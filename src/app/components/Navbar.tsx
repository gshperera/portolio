import Link from "next/link";

const Navbar = () => {
  return (
        <nav className="fixed w-full z-50 top-0 left-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 hover:text-purple-500 dark:hover:text-purple-400 transition-colors">
                    Portfolio <span className="text-purple-600 dark:text-purple-500">.</span>
                </Link>
                <div className="flex gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    <Link href="#experience" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Experience</Link>
                    <Link href="#projects" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Projects</Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar