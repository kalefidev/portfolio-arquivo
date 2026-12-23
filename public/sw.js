// Kill switch for the previous site's service worker (cache "kalefi-*"), still registered in returning visitors.
// It takes over, deletes those caches, unregisters itself and reloads the open tabs once. No fetch handler.
// The current site never registers a worker, so the reload cannot loop. Keep this file published.
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((key) => key.startsWith('kalefi-')).map((key) => caches.delete(key)))
      await self.clients.claim()
      const tabs = await self.clients.matchAll({ type: 'window' })
      await self.registration.unregister()
      // Not awaited: navigation waits for activation to finish, awaiting it here would deadlock.
      tabs.forEach((tab) => tab.navigate(tab.url).catch(() => {}))
    })(),
  )
})
