// Entry for the Academy copy of the guide. scripts/build-academy-guide.mjs bundles
// this with React into public/academy/ask-guide.js, which public/academy/index.html loads.
import { createRoot } from 'react-dom/client'
import { AskTheGuide } from '../AskTheGuide'

const mount = document.createElement('div')
mount.id = 'pl-academy-guide'
document.body.appendChild(mount)
createRoot(mount).render(<AskTheGuide />)
