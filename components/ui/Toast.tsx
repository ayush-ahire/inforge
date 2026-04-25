'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type: 'error' | 'success'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  React.useEffect(() => {
    const t = setTimeout(onClose, 4000)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <div
      className={cn(
        'fixed bottom-6 right-6 z-[9999] flex items-center gap-3 px-5 py-4 rounded-xl border shadow-2xl text-sm font-mono backdrop-blur-md animate-in slide-in-from-bottom-4 fade-in duration-300',
        type === 'error'
          ? 'bg-zinc-950/95 border-red-500/40 text-red-400 shadow-red-900/30'
          : 'bg-zinc-950/95 border-purple-500/40 text-purple-300 shadow-purple-900/30'
      )}
    >
      <span className={cn('text-lg', type === 'error' ? 'text-red-400' : 'text-purple-400')}>
        {type === 'error' ? '✗' : '✓'}
      </span>
      <span>{message}</span>
      <button
        onClick={onClose}
        className="ml-2 text-zinc-500 hover:text-zinc-300 transition-colors"
        aria-label="Close"
      >
        ×
      </button>
    </div>
  )
}

type ToastState = { message: string; type: 'error' | 'success' } | null

export function useToast() {
  const [toast, setToast] = React.useState<ToastState>(null)

  const showToast = React.useCallback((message: string, type: 'error' | 'success' = 'error') => {
    setToast({ message, type })
  }, [])

  const closeToast = React.useCallback(() => setToast(null), [])

  const ToastElement = toast ? (
    <Toast message={toast.message} type={toast.type} onClose={closeToast} />
  ) : null

  return { showToast, ToastElement }
}
