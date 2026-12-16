import Image from "next/image";

/**
 * Renders transparent-blended luxury botanical / perfumery artwork
 * paired with each step of the "How Booking Works" vertical roadmap.
 */
export function BookingStepArt({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    return (
      <div className="relative h-36 sm:h-44 w-56 sm:w-64 mx-auto">
        <Image
          src="/images/booking-step-1.jpg"
          alt="Heritage palace courtyard arch and floral mandap illustration"
          fill
          className="object-contain mix-blend-multiply opacity-85"
          sizes="256px"
        />
      </div>
    );
  }

  if (stepIndex === 1) {
    // Select Your Scents — crystal perfume flacon & botanical rose sprig
    return (
      <svg
        viewBox="0 0 240 160"
        fill="none"
        className="h-36 sm:h-44 w-56 sm:w-64 mx-auto opacity-85"
        aria-hidden="true"
      >
        <g stroke="#9b7236" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          {/* Faceted perfume flacon */}
          <rect x="92" y="54" width="56" height="68" rx="10" fill="#6b2737" fillOpacity="0.06" />
          <path d="M106 54V42h28v12" />
          <rect x="108" y="28" width="24" height="14" rx="3" fill="#9b7236" fillOpacity="0.14" />
          <rect x="102" y="68" width="36" height="36" rx="4" strokeOpacity="0.55" />
          <path d="M108 86h24" strokeOpacity="0.4" />
          {/* Botanical sprig */}
          <path d="M62 124c10-20 20-32 30-38" stroke="#6b2737" />
          <path d="M74 106c-10-4-14-12-10-18 8 2 14 8 10 18Z" fill="#6b2737" fillOpacity="0.1" stroke="#6b2737" />
          <circle cx="62" cy="76" r="10" fill="#b85d6f" fillOpacity="0.12" stroke="#6b2737" />
          <circle cx="62" cy="76" r="4.5" stroke="#6b2737" />
          {/* Delicate scent sparkles */}
          <path d="M168 58v12M162 64h12" strokeOpacity="0.7" />
          <path d="M180 84v8M176 88h8" strokeOpacity="0.5" />
          <circle cx="158" cy="96" r="2" fill="#9b7236" fillOpacity="0.5" stroke="none" />
        </g>
      </svg>
    );
  }

  if (stepIndex === 2) {
    // We Handle Setup — whisper-quiet diffuser & rising mist arcs
    return (
      <svg
        viewBox="0 0 240 160"
        fill="none"
        className="h-36 sm:h-44 w-56 sm:w-64 mx-auto opacity-85"
        aria-hidden="true"
      >
        <g stroke="#9b7236" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          {/* Brass diffuser vessel */}
          <path
            d="M84 126h72l-6-42H90l-6 42Z"
            fill="#9b7236"
            fillOpacity="0.08"
          />
          <ellipse cx="120" cy="84" rx="30" ry="7" fill="#6b2737" fillOpacity="0.08" />
          <path d="M112 77v-8h16v8" />
          {/* Rising aromatic mist waves */}
          <path d="M104 62c-4-10 6-18 2-28" stroke="#6b2737" strokeOpacity="0.65" />
          <path d="M120 60c4-12-6-20 0-32" stroke="#9b7236" strokeOpacity="0.8" />
          <path d="M136 62c4-10-6-18-2-28" stroke="#6b2737" strokeOpacity="0.65" />
          {/* Soft mist dots */}
          <circle cx="96" cy="40" r="2" fill="#9b7236" fillOpacity="0.45" stroke="none" />
          <circle cx="144" cy="42" r="2" fill="#6b2737" fillOpacity="0.45" stroke="none" />
          <circle cx="120" cy="20" r="2.2" fill="#9b7236" fillOpacity="0.55" stroke="none" />
        </g>
      </svg>
    );
  }

  // Step 04 — Guests Remember It — floral wreath & timeless aroma aura
  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      className="h-36 sm:h-44 w-56 sm:w-64 mx-auto opacity-85"
      aria-hidden="true"
    >
      <g stroke="#9b7236" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="120" cy="80" r="42" strokeOpacity="0.45" strokeDasharray="3 4" />
        <circle cx="120" cy="80" r="28" fill="#6b2737" fillOpacity="0.05" stroke="#6b2737" strokeOpacity="0.7" />
        {/* Stylized lotus / floral crest */}
        <path
          d="M120 58c7 10 7 22 0 32-7-10-7-22 0-32Z"
          fill="#9b7236"
          fillOpacity="0.16"
        />
        <path
          d="M120 90c-12-4-18-14-14-24 10 4 14 14 14 24Z"
          fill="#6b2737"
          fillOpacity="0.1"
          stroke="#6b2737"
        />
        <path
          d="M120 90c12-4 18-14 14-24-10 4-14 14-14 24Z"
          fill="#6b2737"
          fillOpacity="0.1"
          stroke="#6b2737"
        />
        <path d="M120 96v14M110 104h20" strokeOpacity="0.6" />
        <circle cx="72" cy="56" r="2" fill="#9b7236" fillOpacity="0.5" stroke="none" />
        <circle cx="168" cy="102" r="2" fill="#6b2737" fillOpacity="0.5" stroke="none" />
      </g>
    </svg>
  );
}
