'use client'

import dynamic from 'next/dynamic'

/**
 * Client-side wrapper for BackgroundScene with dynamic import
 * This component handles the client-only 3D rendering
 */
const BackgroundScene = dynamic(() => import('./BackgroundScene'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 -z-10 bg-dark" />,
})

export default function BackgroundSceneClient() {
  return <BackgroundScene />
}
