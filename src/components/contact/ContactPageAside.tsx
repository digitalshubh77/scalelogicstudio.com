import { Button } from "@/components/ui/Button";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { NumberList } from "@/components/pages/PageBlocks";
import { EMAIL, PHONE, PHONE_TEL, WHATSAPP_URL } from "@/lib/constants";

const channels = [
  { title: "WhatsApp", value: "Fastest reply", href: WHATSAPP_URL, icon: <WhatsAppIcon className="h-6 w-6" /> },
  { title: "Phone, Mon–Sat, 10–7", value: PHONE, href: PHONE_TEL, icon: <PhoneIcon className="h-6 w-6" /> },
  { title: "Email", value: EMAIL, href: `mailto:${EMAIL}`, icon: <MailIcon className="h-6 w-6" /> },
];

export function ContactChannelsRow() {
  return (
    <div className="grid divide-y divide-line rounded-xl border border-line md:grid-cols-[1fr_1fr_1.35fr] md:divide-x md:divide-y-0">
      {channels.map((channel) => (
        <a key={channel.title} href={channel.href} className="group flex items-center gap-4 p-6">
          <span className="flex-none text-accent">{channel.icon}</span>
          <span className="min-w-0">
            <span className="block text-[15px] text-muted">{channel.title}</span>
            <span className="block font-semibold text-ink [overflow-wrap:anywhere] group-hover:text-accent">
              {channel.value}
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}

export function ContactPageAside() {
  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold">What happens next</h2>
      <NumberList
        items={[
          { title: "We read it", description: "Usually within a few hours." },
          { title: "We reply", description: "WhatsApp or email, straight answers." },
          { title: "Book if it fits", description: "Free 30-minute call, no pressure." },
        ]}
      />
      <p className="mt-6 leading-relaxed text-muted">
        Based in Sangli, Maharashtra. Serving solar businesses across India.
      </p>
    </div>
  );
}

export function ContactFAQAside() {
  return (
    <div className="rounded-xl border border-line bg-white p-7 lg:sticky lg:top-28">
      <h3 className="text-xl font-bold">Need a human?</h3>
      <p className="mt-2 leading-relaxed text-muted">
        FAQs cover the basics. For your area, budget or setup, message us or book a call.
      </p>
      <div className="mt-6 flex flex-col gap-3">
        <Button href="/book-a-call">Book a free call</Button>
        <Button href={WHATSAPP_URL} variant="ghost">
          WhatsApp us
        </Button>
      </div>
    </div>
  );
}
