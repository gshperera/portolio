const Experience = () => {
   const experiences = [
        {
            role: "Data Analyst - Intern",
            company: "Nations Trust Bank PLC",
            startDate: "July 2024",
            endDate: "Dec 2024",
            description: "Analyzed customer and transaction data to evaluate the impact of bank promotions and events compared to regular performance. Built interactive dashboards and weekly progress reports using Tableau, SQL, and Excel to support data-driven decision making and business insights",
            technologies: ["Tableau", "SQL", "Excel"]
        },
        // {
        //     role: "",
        //     company: "",
        //     startDate: "",
        //     endDate: "",
        //     period: "",
        //     description: "",
        //     technologies: []
        // }
    ];

    return (
        <section id="experience" className="py-24 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/10">
            <div className="max-w-5xl mx-auto px-6">
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-12">
                    Work Experience <span className="text-purple-600 dark:text-purple-400">.</span>
                </h2>

                <div className="space-y-12">
                    {experiences.map((exp, index) => (
                        <div key={index} className="relative flex gap-6">
                            {/* Dates Column */}
                            <div className="w-24 flex-shrink-0 relative">
                                <div className="absolute top-0 right-0 flex flex-col items-end h-full">
                                    {/* Start Date - at top */}
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                                            {exp.startDate}
                                        </span>
                                    </div>
                                    
                                    {/* Spacer to push end date to bottom */}
                                    <div className="flex-1"></div>
                                    
                                    {/* End Date - at bottom */}
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                                            {exp.endDate}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Timeline Column */}
                            <div className="relative flex flex-col items-center">
                                {/* Vertical line - spans full height of content box */}
                                <div className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 via-purple-400 to-purple-600 dark:from-purple-400 dark:via-purple-500 dark:to-purple-400"></div>
                                
                                {/* Start Dot */}
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-purple-600 dark:bg-purple-400 rounded-full border-2 border-white dark:border-zinc-900"></div>
                                
                                
                                {/* End Dot */}
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-purple-600 dark:bg-purple-400 rounded-full border-2 border-white dark:border-zinc-900"></div>
                            </div>

                            {/* Content Box */}
                            <div className="flex-1 bg-white dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800/80 shadow-sm hover:shadow-lg transition-all hover:border-purple-200 dark:hover:border-purple-800">
                                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
                                    {exp.role}
                                </h3>
                                <p className="text-purple-600 dark:text-purple-400 font-medium mb-3">
                                    {exp.company}
                                </p>
                                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                                    {exp.description}
                                </p>
                                <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800/50">
                                    {exp.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-purple-900/10 px-3 py-1 text-xs font-medium text-zinc-900 dark:text-purple-300 border border-transparent dark:border-purple-500/10"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience