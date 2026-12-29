import { toPng } from 'html-to-image'
import { RESUME_NAME, RESUME_URL } from './data/portfolio'

export const TOAST_EVENT = 'kk-toast'
export const toast = (msg: string) => window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: msg }))

export const resumeLinkProps = {
  href: RESUME_URL,
  download: RESUME_NAME,
  onClick: () => toast('MANIFEST DOWNLOADED'),
}

export async function downloadPng(node: HTMLElement, filename: string) {
  try {
    await document.fonts.ready
    const background = getComputedStyle(document.documentElement).getPropertyValue('--canvas').trim()
    const pad = 24
    const url = await toPng(node, {
      pixelRatio: 2,
      backgroundColor: background,
      width: node.offsetWidth + pad * 2,
      height: node.offsetHeight + pad * 2,
      style: { margin: '0', transform: `translate(${pad}px, ${pad}px)`, width: `${node.offsetWidth}px` },
    })
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    toast('PASS SAVED AS PNG')
  } catch {
    toast('PNG EXPORT FAILED. TRY ANOTHER BROWSER')
  }
}
