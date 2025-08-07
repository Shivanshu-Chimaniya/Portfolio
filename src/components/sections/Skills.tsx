import React from 'react';
import { myInfo } from '../../assets/data';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';

const Skills: React.FC = () => {
    return (
        <SectionContainer>
            <Tile pos="left-0 top-0" size="w-1/2 h-2/5" classes="overflow-scroll pointer-events-auto">
                <h1 className="text-2xl pt-0 font-bold">Preferred </h1>
                <div className='flex flex-wrap mt-4 ps-1 gap-4'>
                    {myInfo.skillsSection.Preferred.map((skill) => (
                        <SkillItem key={skill.name} className={skill.className} children={skill.children} name={skill.name} textColor={skill.textColor} iconColor={skill.iconColor} />
                    ))}
                </div>
            </Tile>
            <Tile pos="top-0 right-0" size="w-1/2 h-2/5" classes="overflow-scroll pointer-events-auto">
                <h1 className="text-2xl pt-0 font-bold">Learning </h1>
                <div className='flex flex-wrap mt-4 ps-1 gap-4'>
                    {myInfo.skillsSection.Learning.map((skill) => (
                        <SkillItem key={skill.name} className={skill.className} children={skill.children} name={skill.name} textColor={skill.textColor} iconColor={skill.iconColor} />
                    ))}
                </div>
            </Tile>

            <Tile pos="left-0 bottom-0" size="w-1/1 h-3/5" classes="overflow-scroll pointer-events-auto">
                <h1 className="text-2xl pt-0 font-bold">Worked With </h1>
                <div className='flex flex-wrap mt-4 ps-1 gap-4 '>
                    {myInfo.skillsSection.WorkedWith.map((skill) => (
                        <SkillItem key={skill.name} className={skill.className} children={skill.children} name={skill.name} textColor={skill.textColor} iconColor={skill.iconColor} />
                    ))}
                </div>
            </Tile>
        </SectionContainer>
    );
};

const SkillItem: React.FC<{ name?: string, iconColor?: string, textColor?: string, className?: string; children?: React.ReactNode }> = ({ name, iconColor, textColor, className, children }) => {
    return (
        <div
            className={`pointer-events-auto group w-15 h-15 box-border p-2 relative rounded aspect-square flex items-center justify-center transition-transform duration-300 ${className} ${iconColor} hover:scale-104 ${Math.random() > 0.5 ? "hover:-rotate-2" : "hover:rotate-2"} hover:-translate-y-[1px]`}
        >
            {children}
            {name && <span className={`${className} ${textColor} group-hover:opacity-100 opacity-0 transition-opacity duration-300 uppercase absolute bottom-[2px] left-1/2 transform -translate-x-1/2 text-[10px]`}>
                {name}
            </span>}
        </div>
    );
};
export default Skills;