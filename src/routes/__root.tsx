import {
  HeadContent,
  Scripts,
  createRootRoute,
  Link,
} from '@tanstack/react-router'
import Footer from '../components/Footer'
import Header from '../components/Header'

import appCss from '../styles.css?url'

/**
 * Applies the saved theme before first paint to avoid a flash of the wrong one.
 * Inlined in <head>, so it can't import; keep it in sync with `applyThemeMode`
 * in `src/components/ThemeToggle.tsx`.
 */
const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`

/** Shown for unknown URLs and for `notFound()` thrown by route loaders. */
function NotFound() {
  return (
    <main className="page-wrap flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="island-kicker mb-3">404</p>
      <h1 className="mb-4 text-3xl font-bold text-foreground">
        Page not found
      </h1>
      <p className="mb-6 text-muted-foreground">
        This page doesn't exist.
      </p>
      <Link
        to="/"
        className="rounded-full border border-border bg-secondary px-5 py-2.5 text-sm font-semibold text-foreground no-underline transition hover:-translate-y-0.5 hover:bg-accent"
      >
        Back to home
      </Link>
    </main>
  )
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Tchunoo Rhee Kahng — Software Engineer' },
      {
        name: 'description',
        content:
          'Senior full-stack engineer with 12+ years building production systems. Former CTO, CMU Architecture grad. Based in Fullerton, CA.',
      },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

/** HTML document wrapping every page with the shared header and footer. */
function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    // The theme script changes <html> attributes before hydration, so the
    // resulting mismatch is expected.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body className="font-sans antialiased [overflow-wrap:anywhere] selection:bg-primary/20">
        <Header />
        {children}
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
