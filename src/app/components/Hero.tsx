import {Download} from 'lucide-react'
import Link from 'next/link';
import HeroChat from './HeroChat';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-16">
            <div className="max-w-6xl mx-auto px-6 w-full">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="space-y-6 flex-1">
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50">
                            Hi, I'm <span className="text-purple-600 dark:text-purple-400">Shanika Perera</span>.
                        </h1>
                        <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                            A Data Science Graduate from SLIIT. I build intelligent solutions and craft clean, resilient code.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <Link
                                href="/cv.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-purple-600 dark:text-white dark:hover:bg-purple-700 shadow-lg shadow-purple-500/20"
                            >
                                <Download className="w-4 h-4" />
                                Download CV
                            </Link>
                            <Link
                                href="#projects"
                                className="inline-flex items-center justify-center rounded-full border border-zinc-200 px-6 py-3 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-purple-500/30 dark:text-purple-300 dark:hover:bg-purple-900/20"
                            >
                                View Projects
                            </Link>
                        </div>
                    </div>

                    <div className="flex-1 w-full md:max-w-md">
                        <HeroChat />
                    </div>
                </div>
            </div>
        </section>
  );
}

export default Hero