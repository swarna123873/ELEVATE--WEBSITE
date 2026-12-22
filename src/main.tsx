import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

/* The brochure is designed for a desktop-width screen. When the window is
   narrower than that (a phone simulator frame, a narrow browser window), the
   desktop version is loaded at 1280 px wide in a frame and shrunk to fit, so
   every screen shows the same design. Real phones already get this through
   the viewport tag in index.html. */
const DESKTOP_W = 1280
const MIN_W = 1024
const IN_FRAME = new URLSearchParams(window.location.search).has('desktop')

const ScaledDesktop = () => {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= MIN_W) window.location.reload()
      else setSize({ w: window.innerWidth, h: window.innerHeight })
    }
    window.addEventListener('resize', onResize)
    document.documentElement.style.overflow = 'hidden'
    return () => window.removeEventListener('resize', onResize)
  }, [])
  const scale = size.w / DESKTOP_W
  return (
    <iframe
      title="Elevate — School ERP + LMS"
      src={`${window.location.pathname}?desktop=1${window.location.hash}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: DESKTOP_W,
        height: size.h / scale,
        border: 0,
        transform: `scale(${scale})`,
        transformOrigin: '0 0',
      }}
    />
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>{!IN_FRAME && window.innerWidth < MIN_W ? <ScaledDesktop /> : <App />}</StrictMode>,
)
