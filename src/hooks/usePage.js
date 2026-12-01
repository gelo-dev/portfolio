import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { setMetadata } from '../utilities/metadata'

export function usePage(title, description) {
  useEffect(() => setMetadata(title, description), [title, description])
}

export function useRoutePosition() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      target?.focus({ preventScroll: true })
      target?.scrollIntoView()
    } else {
      document.getElementById('main-content')?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])
}
