import type { Work } from '../../types'
import Pill from './Pill'

const WorkItem = ({ work }: { work: Work }) => {
    return (
        <div className="relative flex items-start">
            <div className="w-full absolute">
                <div className="ps-[1px] w-4 h-4 bg-text border-4 border-[var(--tile)]" style={{ borderRadius: 'var(--rounded-full)' }}></div>
                <span className="absolute bottom-0 ml-6 text-xs font-bold text-text/70 line-clamp-1">
                    {work.dateRange}
                </span>
            </div>

            <div className="ml-6 mt-5 flex-1">
                <div className="mb-1">
                    <h2 className="text-xl font-bold">{work.title}</h2>
                    <p className="text-xs  text-text/60">{work.company}, {work.location}</p>
                    <div className="w-full h-px bg-[var(--tile)] mt-1 mb-3 max-[600px]:hidden"></div>
                </div>

                <p className="text-xs text-text/80 leading-relaxed mb-3">
                    {work.description}
                </p>

                <div className="flex flex-wrap gap-2">
                    {work.skills.map((skill, skillIndex) => (
                        <Pill key={skillIndex} text={skill} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default WorkItem