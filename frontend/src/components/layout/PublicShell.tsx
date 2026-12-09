import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { MobileStickyBar } from "./MobileStickyBar";
import { getSiteContact } from "@/lib/content-service";

export async function PublicShell({ children }: { children: ReactNode }) {
  const contact = await getSiteContact();

  return (
    <>
      <Navbar whatsappNumber={contact.whatsappNumber} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer contact={contact} />
      <div className="hidden md:block">
        <WhatsAppFloat whatsappNumber={contact.whatsappNumber} />
      </div>
      <MobileStickyBar whatsappNumber={contact.whatsappNumber} />
    </>
  );
}
