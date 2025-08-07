import React from 'react';
import { myInfo } from '../../assets/data';
import Pill from '../parts/Pill';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';
import PlaceHolder from '../parts/PlaceHolder';

const Education: React.FC = () => {
    return (
        <SectionContainer>
            <Tile size="w-2/3 h-6/10 max-[600px]:w-9/9 max-[600px]:h-8/16" pos="left-0 top-0" classes='flex flex-col'>
                <h1 className=" text-2xl font-semibold mb-4">Academics</h1>
                <div className="flex flex-col justify-between grow">
                    {myInfo.education.map((edu, index) => (
                        <div key={index} className="relative flex items-start pointer-events-auto">
                            {edu.current && (
                                <span className="absolute top-1 right-1 text-[9px] bg-green-500/20 text-green-300 px-2 py-0.5 rounded">
                                    Current
                                </span>
                            )}

                            <div>
                                <div className="mb-1">
                                    <h2 className="text-xl mb-1 font-bold text-white">{edu.degreeTitle}</h2>
                                    <p className="text-xs text-white/60">{edu.institution}, {edu.location}</p>
                                    <p className="text-xs mb-2 text-blue-300 font-medium">{edu.dateRange}</p>
                                </div>

                                {edu.topics && (
                                    <div className="flex flex-wrap gap-1">
                                        {edu.topics.map((topic: string, topicIndex: number) => (
                                            <Pill key={topicIndex} text={topic} />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </Tile>

            {/* Stats Section */}

            <Tile size="w-1/3 h-6/10 max-[600px]:w-9/9 max-[600px]:h-7/32" pos="top-0 right-0 max-[600px]:top-8/16">
                <PlaceHolder />
            </Tile>

            {/* Certificates */}
            <div className="absolute bottom-0 right-0 w-full h-4/10 max-[600px]:h-9/32 grid grid-cols-2 p-1 gap-1">
                {myInfo.certifications.map((cert, index) => (
                    <div key={index}>
                        <div className="h-full border-white/10 rounded-lg bg-white/10 border-2 overflow-y-auto pointer-events-auto">
                            <a
                                key={index}
                                href={cert.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group cursor-pointer"
                            >
                                <div className="relative bg-gray-800 overflow-hidden aspect-video mb-2">
                                    <img
                                        src={cert.thumbnail}
                                        alt={cert.title}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            // Fallback if image fails to load
                                            e.currentTarget.style.display = 'none';
                                            const fallbackElement = e.currentTarget.nextElementSibling as HTMLElement;
                                            if (fallbackElement) {
                                                fallbackElement.style.display = 'flex';
                                            }
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 items-center justify-center hidden">
                                        <div className="text-center">
                                            <div className="text-2xl mb-1">🏆</div>
                                            <div className="text-xs font-semibold">Certificate</div>
                                        </div>
                                    </div>

                                    <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded">
                                        {cert.date}
                                    </div>
                                </div>

                                <div className="flex gap-2 ms-2">
                                    <div className="flex-1 min-w-0 ">
                                        <h4 className="text-xs uppercase font-semibold text-white line-clamp-2 group-hover:text-blue-300 transition-colors">
                                            {cert.title}
                                        </h4>
                                        <p className="text-[10px] text-white/60 mt-0.5">{cert.description}</p>
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </SectionContainer>
    );
};

export default Education;