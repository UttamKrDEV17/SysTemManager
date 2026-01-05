import React from 'react'

const Header = () => {
  return (
    <header className='h-16 border-b border-slate-200 dark:border-border-dark bg-white/80 dark:bg-background-dark/90 backdrop-blur-md px-6 flex items-center justify-between z-10 shrink-0'>
        <h2 className="text-xl font-bold dark:text-white text-slate-800 flex items-center gap-2">
                Performance
            </h2>
            <div className="flex items-center gap-4">
                <div
                    className="text-sm text-text-secondary font-mono bg-slate-100 dark:bg-surface-dark px-3 py-1 rounded border border-slate-200 dark:border-border-dark hidden sm:block">
                    Update Speed: Normal
                </div>
                {/* <button
                    className="relative p-2 text-text-secondary hover:text-slate-800 dark:hover:text-white transition-colors">
                    <span className="material-symbols-outlined">more_horiz</span>
                </button> */}
            </div>
    </header>
  )
}

export default Header