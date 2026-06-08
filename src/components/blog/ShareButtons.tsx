'use client'

import { Twitter, Linkedin, Facebook, Link as LinkIcon, Check } from 'lucide-react'
import { useState } from 'react'

interface ShareButtonsProps {
  title: string
  url: string
  showLabel?: boolean
}

export default function ShareButtons({ title, url, showLabel = false }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="flex items-center gap-3">
      {showLabel && <span className="text-sm text-fg-subtle">Share:</span>}

      {/* Twitter */}
      <a
        href={shareLinks.twitter}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-dark-elevated text-fg-subtle transition-all hover:border-[#1DA1F2] hover:bg-[#1DA1F2]/10 hover:text-[#1DA1F2]"
        aria-label="Share on Twitter"
      >
        <Twitter size={18} />
      </a>

      {/* LinkedIn */}
      <a
        href={shareLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-dark-elevated text-fg-subtle transition-all hover:border-[#0A66C2] hover:bg-[#0A66C2]/10 hover:text-[#0A66C2]"
        aria-label="Share on LinkedIn"
      >
        <Linkedin size={18} />
      </a>

      {/* Facebook */}
      <a
        href={shareLinks.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-dark-elevated text-fg-subtle transition-all hover:border-[#1877F2] hover:bg-[#1877F2]/10 hover:text-[#1877F2]"
        aria-label="Share on Facebook"
      >
        <Facebook size={18} />
      </a>

      {/* Copy Link */}
      <button
        onClick={copyToClipboard}
        className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-all ${
          copied
            ? 'border-green-500 bg-green-500/10 text-green-400'
            : 'border-line bg-dark-elevated text-fg-subtle hover:border-ctf-primary hover:bg-ctf-primary/10 hover:text-ctf-primary'
        }`}
        aria-label="Copy link"
      >
        {copied ? <Check size={18} /> : <LinkIcon size={18} />}
      </button>
    </div>
  )
}
