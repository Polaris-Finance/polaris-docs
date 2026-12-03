// Stand-in for next/navigation in the Academy bundle (scripts/build-academy-guide.mjs).
// The Academy is one static page whose sections live in the hash, so the path the
// guide reports follows the hash, and a push to the Academy only changes the hash.
import { useEffect, useState } from 'react'

function current() {
  return `${window.location.pathname}${window.location.hash}`
}

function page(pathname) {
  return pathname.replace(/index\.html$/, '').replace(/\/$/, '')
}

export function usePathname() {
  const [path, setPath] = useState(current)
  useEffect(() => {
    const update = () => setPath(current())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  return path
}

const router = {
  push(href) {
    const url = new URL(href, window.location.href)
    if (page(url.pathname) === page(window.location.pathname)) {
      window.location.hash = url.hash
      return
    }
    window.location.assign(url.href)
  }
}

export function useRouter() {
  return router
}
