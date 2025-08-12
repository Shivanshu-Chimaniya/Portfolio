import React from 'react';
import { myInfo } from '../../assets/data';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';
import PlaceHolder from '../parts/PlaceHolder';
import WorkItem from '../parts/WorkItem';

interface ExperienceProps {
    isExiting?: boolean;
}

const Experience: React.FC<ExperienceProps> = ({ }) => {
    return (
        <SectionContainer >
            <Tile pos="top-0 left-0" size="w-2/3 h-1/1 max-[600px]:w-9/9 max-[600px]:h-12/16" animationDelay={0}>
                <h1 className="text-2xl font-semibold mb-4 max-[600px]:text-xl max-[600px]:mb-3">Professional Experience</h1>
                <div className="relative">
                    <div className="absolute left-2 top-2 bottom-0 w-0.5 bg-text/50 transform -translate-x-[50%]"></div>
                    <div className="space-y-9">
                        {myInfo.experience.work.map((work, index) => (
                            <WorkItem key={index} work={work} />
                        ))}
                    </div>
                </div>
            </Tile>

            <Tile size="w-1/3 h-1/2 max-[600px]:w-4/9 max-[600px]:h-4/16" pos="top-0 right-0 max-[600px]:top-12/16 max-[600px]:right-5/9">
                <h3 className="text-lg font-bold mb-3 text-center max-[600px]:hidden">Experience Stats</h3>
                <div className="space-y-4 max-[600px]:space-y-3">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-contact-c3 max-[600px]:text-lg" >MERN</div>
                        <div className="text-xs opacity-60 max-[600px]:text-[8px] max-[600px]:-mt-1 ">Stack Focus</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-contact-c1 max-[600px]:text-lg">2+</div>
                        <div className="text-xs opacity-60 max-[600px]:text-[8px] max-[600px]:-mt-1 ">Years Experience</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-contact-c2 max-[600px]:text-lg">6+</div>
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