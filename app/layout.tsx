import type { Metadata } from 'next'
import './globals.css'
import Script from 'next/script'

export const metadata: Metadata = {
  title: 'Sarvesh R - Portfolio',
  description: 'Computer Science Engineering Student | Machine Learning Enthusiast | Full-Stack Developer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>
        {children}
        <Script id="scroll-animations" strategy="afterInteractive">
          {`
            // Intersection Observer for fade-in animations
            const observerOptions = {
              threshold: 0.1,
              rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('fade-in');
                }
              });
            }, observerOptions);

            // Observe all sections and cards when DOM is loaded
            if (typeof window !== 'undefined') {
              window.addEventListener('load', () => {
                document.querySelectorAll('section, .project-card, .skill-category, .achievement-card, .activity-card, .cert-card').forEach(el => {
                  observer.observe(el);
                });
              });
            }
          `}
        </Script>
      </body>
    </html>
  )
}
