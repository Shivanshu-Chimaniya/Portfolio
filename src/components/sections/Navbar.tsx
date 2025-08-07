import React from 'react'
import { myInfo } from '../../assets/data';
import { FaDownload } from 'react-icons/fa';

const Navbar: React.FC<{ navItems: { name: string, icon: React.ReactNode }[]; activeSection: string; handleChangeSection: Function }> = ({ navItems, activeSection, handleChangeSection }) => {
    return (
        <div className="md:max-w-88 h-24 max-[600px]:h-20 md:h-full bg-black border-t md:border-r border-gray-800 relative overflow-hidden">
            <div className="max-[900px]:px-2 px-6 py-6  content-overlay h-full flex flex-row justify-center md:flex-col md:justify-between max-[900px]:text-sm max-[600px]:py-1">
                <div className="hidden md:block bg-black rounded-lg p-4">
                    <h1 className="text-2xl font-bold text-white">
                        <span className='hidden lg:inline-block'>
                            {myInfo.name}
                        </span>
                        <span className='inline-block lg:hidden'>
                            {myInfo.firstName}
                        </span>
                    </h1>
                </div>

                {/* Navigation */}
                <nav className="flex justify-between w-full md:block md:space-y-2">
                    {navItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => handleChangeSection(item.name)}

                            className={`min-[600px]:w-full rounded-lg transition-all duration-200 
                  ${activeSection === item.name
                                    ? 'text-white bg-black'
                                    : 'text-gray-400 hover:text-white/80 hover:bg-black hover:bg-opacity-80'
                                }`}
                        >
                            <p className={`font-semibold uppercase px-4 py-3 text-left line-clamp-1 max-[850px]:px-4 max-[850px]:py-2 max-[850px]:text-center max-[850px]:flex flex-col justify-center items-center gap-1  max-[600px]:p-0  max-[600px]:mx-1`}>
                                <span className="size-4 inline-block min-[850px]:me-4 align-middle max-[850px]:size-6 max-[600px]:size-4">
                                    {item.icon}
                                </span>
                                <span className='max-[850px]:text-[9px] max-[600px]:text-[7px]'>
                                    {item.name}
                                </span>
                            </p>
                        </button>
                    ))}
                </nav>

                {/* Download CV Button */}
                <div className="hidden md:block">
                    <div className="bg-black rounded-lg p-2">
                        <button className="w-full px-4 py-3 bg-white text-black hover:bg-gray-200 rounded-lg transition-colors duration-200 font-medium" onClick={() => {
                            const link = document.createElement('a');
                            link.href = myInfo.contact.resume.link;
                            link.download = myInfo.contact.resume.value;
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                        }}>
                            <span className='max-[850px]:flex text-center uppercase flex-col justify-center items-center gap-1'>
                                <span className="max-[850px]:hidden">
                                    Download {" "}
                                </span>
                                <span className='min-[850px]:hidden'>
                                    <FaDownload className='size-[24px]' />
                                </span>
                                <span className='max-[850px]:text-xs'>
                                    CV
                                </span>
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar