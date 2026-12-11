import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { WHATSAPP_URL, TRUST_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: React.ReactNode;
  subtitle: string;
  showButtons?: boolean;
  trustItems?: string[];
  aside?: React.ReactNode;
  image?: { src: string; alt: string };
};

export function PageHero({ title, subtitle, showButtons = true, trustItems, aside, image }: PageHeroProps) {
  return (
    <section className="relative bg-surface">
      {image && (
        <div className="cut-left relative h-52 sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[46%]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 46vw"
            className="object-cover"
          />
        </div>
      )}

      <Container
        className={cn(
          "relative py-12 md:py-16 lg:min-h-[460px] lg:items-center lg:py-20",
          aside ? "grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16" : "lg:flex",
        )}
      >
        <div className={cn(!aside && "lg:w-[52%]")}>
          <h1 className="text-[clamp(2.125rem,4.2vw,3.375rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
            {title}
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-text">{subtitle}</p>

          {showButtons && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/book-a-call" size="lg">
                Book a free call
              </Button>
              <Button href={WHATSAPP_URL} size="lg" variant="ghost">
                Chat on WhatsApp
              </Button>
            </div>
          )}

          {trustItems && (
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-medium text-ink">
              {trustItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon className="h-5 w-5 flex-none text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
        {aside}
      </Container>
    </section>
  );
}

export function PageFinalCTA({
  title,
  description,
  aside,
}: {
  title: string;
  description: string;
  /** Replaces the trust list, e.g. with a form. */
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-accent text-white">
      <div
        className="absolute inset-y-0 right-0 hidden w-[38%] bg-accent-deep [clip-path:polygon(34%_0,100%_0,100%_100%,0_100%)] lg:block"
        aria-hidden
      />
      <Container className="relative grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 className="max-w-2xl text-[clamp(1.875rem,3.6vw,2.875rem)] font-bold text-white">{title}</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/book-a-call" size="lg" variant="white">
              Book a free call
            </Button>
            <Button href={WHATSAPP_URL} size="lg" variant="ghost-dark">
              Chat on WhatsApp
            </Button>
          </div>
        </div>
        {aside ?? (
        <ul className="space-y-3 text-lg font-semibold lg:justify-self-end">
          {TRUST_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <CheckIcon className="h-6 w-6 flex-none" />
              {item}
            </li>
          ))}
        </ul>
        )}
      </Container>
    </section>
  );
}
