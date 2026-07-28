import React from 'react';
import { myInfo } from '../../assets/data';
import ColoredSocialLink from '../parts/ColoredSocialLink';
import SkillItem from '../parts/SkillItem';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';

const Home: React.FC = () => {
    return (
        <SectionContainer>
            <Tile pos="top-0 left-0" size="w-2/3 h-1/3 max-[600px]:w-5/9 max-[600px]:h-5/16" id={"1"}>
                <h1 className="text-4xl font-bold">Hi, I'm {myInfo.firstName}</h1>
                <h3 className="text-3xl mt-2 font-semibold opacity-25">{myInfo.title}</h3>
            </Tile>

            <Tile pos="top-0 right-0 max-[600px]:top-4/16 max-[600px]:right-0" size="w-1/3 h-2/3 max-[600px]:w-4/9 max-[600px]:h-8/16"  id={"2"}>
                <h1 className="text-2xl pt-0 font-bold">Tech Stack</h1>
                <div className='flex flex-wrap justify-between mt-1 ps-1'>
                    {myInfo.skills.map((skill) => (
                        <SkillItem
                            key={skill.name}
                            className={skill.className}
                            iconColor={skill.iconColor}
                            textColor={skill.textColor}
                            bgColor={skill.bgColor}>
                            {skill.children}
                        </SkillItem>
                    ))}
                </div>
            </Tile>

            <Tile pos="bottom-0 left-0 max-[600px]:bottom-4/16 max-[600px]:left-0" size="w-1/3 h-2/3 max-[600px]:w-5/9 max-[600px]:h-7/16"  id={"3"}>
                <h3 className="text-md">I'm a Computer Science student and a full stack developer with a passion for building clean web applications and tackling complex problems through competitive programming.</h3>

            </Tile>

            <Tile pos="top-1/3 left-1/3 max-[600px]:top-0 max-[600px]:left-5/9" size="w-1/3 h-1/3 max-[600px]:w-4/9 max-[600px]:h-4/16" padding='p-0'  id={"4"}>
                <img
                    src={myInfo.pfp.url}
                    alt={myInfo.pfp.alt}
                    className="object-cover"
                    style={{ borderRadius: 'var(--rounded-tile)' }}
                />
            </Tile>

            {/* Div 5 - Like Div 1 but offset to the right */}
            <div className="absolute bottom-0 right-0 w-2/3 h-1/3 p-1 max-[600px]:w-9/9 max-[600px]:h-4/16 ">
                <div className='grid grid-cols-4 grid-rows-2 gap-2 h-full w-full'>
                    <div className='col-span-4 w-full h-full flex items-center justify-center box-border   shadow-(--tile-shadow)' style={{ borderRadius: 'var(--rounded-tile)' }}>
                        <div className='h-full w-full border border-[var(--tile)] bg-[var(--tile)] flex items-center justify-start pointer-events-auto' style={{ borderRadius: 'var(--rounded-tile)' }}>
                            <div className='w-full flex justify-between items-center p-3 transition-transform duration-300 group cursor-pointer' style={{ borderRadius: 'var(--rounded-tile)' }}
                            >
                                {myInfo.contact.email.children}
                                <div className='flex items-center'>
                                    <span className='text-md transition-transform duration-300 group-hover:-translate-x-6 ml-6'>{myInfo.contact.email.address}</span>
                                    <div className='-ml-4 opacity-0 group-hover:opacity-90 transition-opacity duration-300'
                                        onClick={() => window.open(myInfo.contact.email.link)}
                                    >
                                        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2.1} d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14' />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {myInfo.socials.map((social) => (
                        <div key={social.name} className='w-full h-full flex items-center justify-center box-border   shadow-(--tile-shadow)' style={{ borderRadius: 'var(--rounded-tile)' }}>
                            <div className={`h-full w-full border border-[var(--tile)] flex items-center justify-start ${social.bgColor}`} style={{ borderRadius: 'var(--rounded-tile)' }}>
                                <ColoredSocialLink onClick={() => window.open(social.link)}
                                    textColor={social.textColor}
                                    iconColor={social.iconColor}
                                    bgColor={social.bgColor}
                                    className={social.className}
                                    text={social.text}
                                >
                                    {social.children}
                                </ColoredSocialLink> </div>
                        </div>
                    ))}
                </div>
            </div>
        </SectionContainer>
    );
};


export default Home;