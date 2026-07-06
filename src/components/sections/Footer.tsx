import { Container } from '../ui/Container';

export function Footer() {
  const links = {
    Studio: [
      { label: 'Services', href: '#services' },
      { label: 'Process', href: '#process' },
      { label: 'Why Zru.', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
    Social: [
      { label: 'Twitter / X', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Dribbble', href: '#' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  };

  return (
    <footer className="pt-20 pb-10 border-t border-border bg-bg relative">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent pointer-events-none" aria-hidden="true" />
      
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-12 md:gap-8 mb-16">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5 font-display text-xl font-semibold text-text-primary mb-6 inline-flex hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 rounded-lg overflow-hidden">
                <img src="/zru-logo.jpg" alt="" className="w-full h-full object-cover scale-150" />
              </div>
              <span>Zru.</span>
            </a>
            <p className="text-text-secondary max-w-sm">
              An independent design and development studio for ambitious first launches, thoughtful rebrands, and digital products built from zero.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-medium text-text-primary mb-5">Studio</h4>
            <ul className="space-y-3">
              {links.Studio.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-text-muted hover:text-text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-medium text-text-primary mb-5">Social</h4>
            <ul className="space-y-3">
              {links.Social.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-text-muted hover:text-text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-medium text-text-primary mb-5">Legal</h4>
            <ul className="space-y-3">
              {links.Legal.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-text-muted hover:text-text-primary transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} Zru. studio. All rights reserved.
          </p>
          <p className="text-text-muted text-sm flex items-center gap-1.5">
            Built from zero. <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent/80" />
          </p>
        </div>
      </Container>
    </footer>
  );
}
