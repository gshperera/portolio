"use client";

import { ExternalLink, Github, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const Projects = () => {
  const [expandedProjects, setExpandedProjects] = useState<{[key: number]: boolean}>({});
  
  const projects = [
        {
            title: "Answer Genei",
            description: "A conversational AI application that combines LLM with real-time web search to answer user questions more accurately.",
            technologies: ["LanchGraph", "LangChain", "Python", "FastAPI", "Next.js", "Tailwind CSS", "TypeScript"],
            liveUrl: "https://answergenei.onrender.com/",
            githubUrl: "https://github.com/gshperera/AnswerGenei",
            image: "/projects/bot.png",
            type: "app"
        },
        {
            title: "Conversational RAG Application",
            description: "Developed a history-aware Retrieval-Augmented Generation (RAG) chatbot that answers questions using custom document knowledge. Implemented semantic search with embeddings, vector storage using ChromaDB, contextual query reformulation, and multi-turn conversation memory using LangChain.",
            technologies: ["Langchain", "Python", "OpenAI", "ChromaDB", "Vector Embeddings"],
            liveUrl: "",
            githubUrl: "",
            type: "app"
        },
        {
            title: "Research: CKDu Risk Prediction",
            description: "Final-year research project proposing a data-driven framework to identify environmental risk factors and predict Chronic Kidney Disease of Unknown Etiology (CKDu) in Sri Lanka.",
            technologies: ["Python", "Pandas", "Scikit-learn", "NumPy", "Matplotlib", "Seaborn", "Random Forest", "XGBoost", "Statistical Analysis"],
            liveUrl: "https://www.spiedigitallibrary.org/conference-proceedings-of-spie/13977/1397709/An-integrated-data-driven-approach-for-chronic-kidney-disease-of/10.1117/12.3091888.short",
            githubUrl: "",
            pdfUrl: "./research/ckd-research.pdf",
            type: "research"
        }
    ];

  const toggleTechnologies = (index: number) => {
    setExpandedProjects(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

    return (
        <section id="projects" className="py-24 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/10">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-12">
                    Featured Projects
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="flex gap-6 p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800/80 transition-all hover:shadow-lg dark:hover:border-purple-500/50 dark:hover:shadow-purple-500/10"
                        >
                            {/* Image Side */}
                            <Link
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:opacity-90 transition-opacity cursor-pointer"
                            >
                                {project.image ? (
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover"
                                        sizes="128px"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-3xl">
                                        {project.type === 'research' ? '📚' : '🚀'}
                                    </div>
                                )}
                            </Link>

                            {/* Content Side */}
                            <div className="flex-1 flex flex-col justify-between">
                                <div className="space-y-3">
                                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                                        {project.title}
                                    </h3>
                                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm line-clamp-2">
                                        {project.description}
                                    </p>
                                    
                                    {/* Technologies Section */}
                                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                        {/* Show first 4 technologies */}
                                        {project.technologies.slice(0, 4).map((tech) => (
                                            <span
                                                key={tech}
                                                className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-purple-900/20 px-2.5 py-0.5 text-xs font-medium text-zinc-900 dark:text-purple-300"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                        
                                        {/* Show remaining technologies if expanded */}
                                        {expandedProjects[index] && (
                                          <>
                                            {project.technologies.slice(4).map((tech) => (
                                              <span
                                                  key={tech}
                                                  className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-purple-900/20 px-2.5 py-0.5 text-xs font-medium text-zinc-900 dark:text-purple-300"
                                              >
                                                  {tech}
                                              </span>
                                            ))}
                                          </>
                                        )}
                                        
                                        {/* Expand/Collapse Button */}
                                        {project.technologies.length > 4 && (
                                          <button
                                            onClick={() => toggleTechnologies(index)}
                                            className="inline-flex items-center gap-1 rounded-full bg-zinc-200 dark:bg-zinc-700 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
                                          >
                                            {expandedProjects[index] ? (
                                              <>
                                                Show less
                                                <ChevronUp className="w-3 h-3" />
                                              </>
                                            ) : (
                                              <>
                                                +{project.technologies.length - 4} more
                                                <ChevronDown className="w-3 h-3" />
                                              </>
                                            )}
                                          </button>
                                        )}
                                    </div>
                                </div>

                                {/* Links Section */}
                                <div className="flex gap-4 pt-4 mt-3 border-t border-zinc-100 dark:border-zinc-800/50">
                                    <Link
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-purple-400 transition-colors"
                                    >
                                        <ExternalLink className="w-3.5 h-3.5" />
                                        {project.type === 'research' ? 'View Paper' : 'Live Demo'}
                                    </Link>

                                    {project.type === 'research' ? (
                                        project.pdfUrl && (
                                            <Link
                                                href={project.pdfUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-purple-400 transition-colors"
                                            >
                                                <FileText className="w-3.5 h-3.5" />
                                                Download PDF
                                            </Link>
                                        )
                                    ) : (
                                        <Link
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-purple-400 transition-colors"
                                        >
                                            <Github className="w-3.5 h-3.5" />
                                            Source Code
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;