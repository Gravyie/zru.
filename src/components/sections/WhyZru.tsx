import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Stagger, StaggerItem } from '../ui/FadeIn';

export function WhyZru() {
  const reasons = [
    {
      icon: '□',
      title: 'Direct access',
      copy: 'Collaborate with the people doing the work, not a chain of intermediaries.',
    },
    {
      icon: '◎',
      title: 'Intentional work',
      copy: 'Every decision connects back to your audience, goals, and next stage.',
    },
    {
      icon: '↯',
      title: 'Built to move',
      copy: 'Lean processes keep momentum high without sacrificing the details.',
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background divider line */}
      <div className="absolute top-[35%] left-0 right-0 h-px bg-border hidden md:block" aria-hidden="true" />

      <Container>
        <SectionHeading
          title="Why build with zru?"
          subtitle="A fresh studio means focused attention, honest collaboration, and a real stake in making your launch count."
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 mt-20 relative z-10">
          {reasons.map((reason, i) => (
            <StaggerItem key={reason.title} className="text-center group">
              <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-surface-2 border border-border flex items-center justify-center text-3xl text-text-muted group-hover:text-accent group-hover:border-accent/30 group-hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] transition-all duration-500 relative">
                {/* Inner glow */}
                <div className="absolute inset-2 rounded-full bg-gradient-to-b from-surface-3 to-surface-2 pointer-events-none" />
                <span className="relative z-10">{reason.icon}</span>
              </div>
              <h3 className="text-xl font-display font-medium text-text-primary mb-4">
                {reason.title}
              </h3>
              <p className="text-text-secondary leading-relaxed max-w-sm mx-auto">
                {reason.copy}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
