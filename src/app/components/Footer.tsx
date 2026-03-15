import React from 'react'

const Footer = () => {
   return (
        <footer className="border-t border-zinc-200 dark:border-zinc-800 py-12">
            <div className="max-w-5xl mx-auto px-6 text-center">
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    © {new Date().getFullYear()} gshperera. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer