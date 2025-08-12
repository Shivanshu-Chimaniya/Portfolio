import React from 'react';
import { myInfo } from '../../assets/data';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';
import SkillItem from '../parts/SkillItem';

const Skills: React.FC = () => {
    return (
        <SectionContainer>
            <Tile pos="left-0 top-0" size="w-1/2 h-2/5" classes="overflow-scroll">
                <h1 className="text-2xl pt-0 font-bold">Preferred </h1>
                <div className='flex flex-wrap mt-4 ps-1 gap-4'>
                    {myInfo.skillsSection.Preferred.map((skill) => (
                        <SkillItem key={skill.name}
                            name={skill.name}
                            children={skill.children}
                            iconColor={skill.iconColor}
                            textColor={skill.textColor}
                            bgColor={skill.bgColor}
                            className={skill.className}
                            hasText
                        />
                    ))}
                </div>
            </Tile>
            <Tile pos="top-0 right-0" size="w-1/2 h-2/5" classes="overflow-scroll pointer-events-auto">
                <h1 className="text-2xl pt-0 font-bold">Learning </h1>
                <div className='flex flex-wrap mt-4 ps-1 gap-4'>
                    {myInfo.skillsSection.Learning.map((skill) => (
                        <SkillItem key={skill.name}
                            name={skill.name}
                            children={skill.children}
                            iconColor={skill.iconColor}
                            textColor={skill.textColor}
                            bgColor={skill.bgColor}
                            className={skill.className}
                            hasText
                        />
                    ))}
                </div>
            </Tile>

            <Tile pos="left-0 bottom-0" size="w-1/1 h-3/5" classes="overflow-scroll pointer-events-auto">
                <h1 className="text-2xl pt-0 font-bold">Worked With </h1>
                <div className='flex flex-wrap mt-4 ps-1 gap-4 '>
                    {myInfo.skillsSection.WorkedWith.map((skill) => (
                        <SkillItem key={skill.name}
                            name={skill.name}
                            children={skill.children}
                            iconColor={skill.iconColor}
                            textColor={skill.textColor}
                            bgColor={skill.bgColor}
                            className={skill.className}
                            hasText
                        />
                    ))}
                </div>
            </Tile>
        </SectionContainer>
    );
};

export default Skills;