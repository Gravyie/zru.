import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Stagger, StaggerItem } from '../ui/FadeIn';

export function LogoStrip() {
  const principles = [
    'Strategy before screens',
    'Direct collaboration',
    'Designed to grow',
  ];

  return (
    <section className="py-12 border-y border-border bg-surface-2/30">
      <Container>
        <Stagger className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-border">
          {principles.map((text, i) => (
            <StaggerItem key={i} className="w-full text-center pt-8 md:pt-0 first:pt-0">
              <span className="text-sm font-display tracking-[0.1em] uppercase text-text-muted">
                {text}
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
