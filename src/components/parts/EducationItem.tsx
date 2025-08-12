import type { Education } from '../../types'
import Pill from './Pill'

const EducationItem = ({ education }: { education: Education }) => {
    return (
        <div className="relative flex items-start">
            {education.current && (
                <span className="absolute top-1 right-1 text-[9px] bg-[var(--current-badge-bg)] text-[var(--current-badge-text)] px-2 py-0.5" style={{ borderRadius: 'var(--rounded-element)' }}>
                    Current
                </span>
            )}

            <div>
                <div className="mb-1">
                    <h2 className="text-xl mb-1 font-bold">{education.degreeTitle}</h2>
                    <p className="text-xs text-text/60">{education.institution}, {education.location}</p>
                    <p className="text-xs mb-2 text-blue-300 font-medium">{education.dateRange}</p>
                </div>

                {education.topics && (
                    <div className="flex flex-wrap gap-1">
                        {education.topics.map((topic: string, topicIndex: number) => (
                            <Pill key={topicIndex} text={topic} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default EducationItem