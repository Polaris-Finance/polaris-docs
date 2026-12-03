// Entry for the Academy copies of the docs search and the guide.
// scripts/build-academy-guide.mjs bundles this with React into public/academy/ask-guide/,
// which public/academy/index.html loads.
import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ASK_GUIDE_ENDPOINT } from '../../app/site-config.mjs'
import { AskTheGuide } from '../AskTheGuide'
import { PolarisSearch } from '../PolarisSearch'

function isEditable(element) {
  return Boolean(element?.closest?.('input, textarea, select, [contenteditable="true"]'))
}

// The Academy keeps its own search field in the top bar; clicking it, typing in it,
// the phone icon, slash or Cmd/Ctrl+K open the same search dialog as the docs.
// Focus alone does not, because the dialog hands focus back to the field on close.
function AcademySearch() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const field = document.getElementById('q')
    const icon = document.querySelector('.search-ic')
    if (field) {
      field.placeholder = ASK_GUIDE_ENDPOINT ? 'Search or ask' : 'Search'
      field.readOnly = true
    }
    const openFrom = (event) => {
      event.preventDefault()
      event.stopImmediatePropagation()
      event.currentTarget.blur?.()
      setOpen(true)
    }
    const onFieldKey = (event) => {
      if (event.key === 'Enter' || event.key === ' ' || event.key.length === 1) openFrom(event)
    }
    const onKey = (event) => {
      if (isEditable(document.activeElement)) return
      const commandK = event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)
      if (event.key !== '/' && !commandK) return
      event.preventDefault()
      setOpen(true)
    }
    field?.addEventListener('mousedown', openFrom)
    field?.addEventListener('keydown', onFieldKey)
    icon?.addEventListener('click', openFrom, true)
    window.addEventListener('keydown', onKey)
    return () => {
      field?.removeEventListener('mousedown', openFrom)
      field?.removeEventListener('keydown', onFieldKey)
      icon?.removeEventListener('click', openFrom, true)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <PolarisSearch
      open={open}
      onOpenChange={setOpen}
      onMenuRequest={() => {
        setOpen(false)
        document.getElementById('menu')?.click()
      }}
    />
  )
}

const mount = document.createElement('div')
mount.id = 'pl-academy-guide'
document.body.appendChild(mount)
createRoot(mount).render(
  <>
    <AcademySearch />
    <AskTheGuide />
  </>
)
