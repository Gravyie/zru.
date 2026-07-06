import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { FadeIn } from '../ui/FadeIn';

export function CTA() {
  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      <Container>
        <div className="relative rounded-[2.5rem] bg-surface-2 border border-border p-10 sm:p-20 overflow-hidden text-center shadow-[0_0_80px_rgba(0,0,0,0.5)]">
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-bg to-accent-2/10 pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" aria-hidden="true" />
          
          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            <FadeIn delay={0.1}>
              <Badge variant="success" pulse className="mb-8">
                Now welcoming founding clients
              </Badge>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-semibold tracking-[-0.03em] text-text-warm mb-6 leading-[1.1]">
                Build the first chapter with us.
              </h2>
            </FadeIn>
            
            <FadeIn delay={0.3}>
              <p className="text-lg sm:text-xl text-text-secondary leading-relaxed mb-10 max-w-2xl mx-auto">
                Tell us what you are starting, changing, or trying to make real. We will come back with a focused way forward.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.4}>
              <Button href="mailto:hello@zru.studio" size="lg" variant="primary">
                Start a conversation
              </Button>
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  );
}
