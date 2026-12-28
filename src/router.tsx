import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

/** Creates the router. `routeTree` is generated from `src/routes`; don't edit it. */
export function getRouter() {
  const router = createTanStackRouter({
    routeTree,

    scrollRestoration: true,
    // Preload a route when the user hovers or focuses its link.
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
  })

  return router
}

// Registers the router type so links, params and loader data are type-checked.
declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
