import React from 'react';
import { myInfo } from '../../assets/data';
import Pill from '../parts/Pill';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';
import PlaceHolder from '../parts/PlaceHolder';

const Experience: React.FC = () => {
    return (
        <SectionContainer>
            <Tile pos="top-0 left-0" size="w-2/3 h-1/1 max-[600px]:w-9/9 max-[600px]:h-12/16">
                <h1 className="text-2xl font-semibold mb-4 max-[600px]:text-xl max-[600px]:mb-3">Professional Experience</h1>
                <div className="relative">
                    <div className="absolute left-2 top-2 bottom-0 w-0.5 bg-white/50 transform -translate-x-[1px]"></div>
                    <div className="space-y-9">
                        {myInfo.experience.work.map((work, index) => (
                            <div key={index} className="relative flex items-start">
                                <div className="w-full absolute">
                                    <div className="ps-[1px] w-4 h-4 bg-white rounded-full border-4 border-white/10 "></div>
                                    <span className="absolute bottom-0 ml-6 text-xs font-bold text-white/70 line-clamp-1">
                                        {work.dateRange}
                                    </span>
                                </div>

                                <div className="ml-6 mt-5 flex-1">
                                    <div className="mb-1">
                                        <h2 className="text-xl font-bold text-white">{work.title}</h2>
                                        <p className="text-xs  text-white/60">{work.company}, {work.location}</p>
                                        <div className="w-full h-px bg-white/10 mt-1 mb-3 max-[600px]:hidden"></div>
                                    </div>

                                    <p className="text-xs text-white/80 leading-relaxed mb-3">
                                        {work.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {work.skills.map((skill, skillIndex) => (
                                            <Pill key={skillIndex} text={skill} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Tile>

            {/* Stats Section */}
            <Tile size="w-1/3 h-1/2 max-[600px]:w-4/9 max-[600px]:h-4/16" pos="top-0 right-0 max-[600px]:top-12/16 max-[600px]:right-5/9">
                <h3 className="text-lg font-bold mb-3 text-center max-[600px]:hidden">Experience Stats</h3>
                <div className="space-y-4 max-[600px]:space-y-3">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-purple-400 max-[600px]:text-lg" >MERN</div>
                        <div className="text-xs opacity-60 max-[600px]:text-[8px] max-[600px]:-mt-1 ">Stack Focus</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-400 max-[600px]:text-lg">2+</div>
                        <div className="text-xs opacity-60 max-[600px]:text-[8px] max-[600px]:-mt-1 ">Years Experience</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-green-400 max-[600px]:text-lg">6+</div>
                        <div className="text-xs opacity-60 max-[600px]:text-[8px] max-[600px]:-mt-1 ">Projects</div>
                    </div>
                </div>
            </Tile>

            <Tile size="w-1/3 h-1/2 max-[600px]:w-5/9 max-[600px]:h-4/16" pos="bottom-0 right-0">

                <PlaceHolder />
            </Tile>
        </SectionContainer>
    );
};

export default Experience;