// Stand-in for next/navigation in the Academy bundle (scripts/build-academy-guide.mjs).
// The Academy is one static page whose sections live in the hash, so the path the
// guide reports follows the hash.
import { useEffect, useState } from 'react'

function current() {
  return `${window.location.pathname}${window.location.hash}`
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
