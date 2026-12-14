import type { Model } from "mongoose";

/**
 * Re-sequences all documents in an ordered collection to 1..N.
 * If `movedId` and `targetOrder` are provided, moves `movedId` to that 1-based position.
 */
export async function syncCollectionOrder<T extends { _id: unknown; order?: number }>(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  model: Model<any>,
  movedId?: string,
  targetOrder?: number
): Promise<Array<T & { id: string }>> {
  const docs = (await model
    .find({})
    .sort({ order: 1, createdAt: 1 })
    .lean()) as T[];

  if (!docs.length) return [];

  let ordered = [...docs];
  if (movedId && targetOrder !== undefined && Number.isFinite(targetOrder)) {
    const currentIdx = ordered.findIndex((d) => String(d._id) === movedId);
    if (currentIdx !== -1) {
      const [moved] = ordered.splice(currentIdx, 1);
      const clampedIdx = Math.max(
        0,
        Math.min(ordered.length, Math.round(targetOrder) - 1)
      );
      ordered.splice(clampedIdx, 0, moved);
    }
  }

  const bulkOps = ordered
    .map((doc, idx) => {
      const nextOrder = idx + 1;
      if (doc.order === nextOrder) return null;
      return {
        updateOne: {
          filter: { _id: doc._id },
          update: { $set: { order: nextOrder } },
        },
      };
    })
    .filter((op): op is NonNullable<typeof op> => op !== null);

  if (bulkOps.length > 0) {
    await model.bulkWrite(bulkOps);
    ordered = ordered.map((doc, idx) => ({ ...doc, order: idx + 1 }));
  }

  return ordered.map((d) => ({ ...d, id: String(d._id) }));
}
