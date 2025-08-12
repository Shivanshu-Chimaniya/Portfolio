import React, { useEffect, useRef } from 'react'
import { myInfo } from '../../assets/data';
import { FaDownload } from 'react-icons/fa';
import NavButtons from '../parts/NavButtons';

const Navbar: React.FC<{
    navItems: { name: string, icon: React.ReactNode }[];
    activeSection: string;
    handleChangeSection: Function;
    navigateToSection: (direction: 'next' | 'prev') => void;
}> = ({ navItems, activeSection, handleChangeSection, navigateToSection }) => {
    const navbarRef = useRef<HTMLDivElement>(null);

    const handleScroll = (event: WheelEvent) => {
        event.preventDefault();
        navigateToSection(event.deltaY > 0 ? 'next' : 'prev');
    };

    useEffect(() => {
        const navbar = navbarRef.current;
        if (navbar) {
            navbar.addEventListener('wheel', handleScroll, { passive: false });
            // Cleanup on unmount
            return () => {
                navbar.removeEventListener('wheel', handleScroll);
            };
        }
    }, [activeSection, navigateToSection]);

    return (
        <div
            ref={navbarRef}
            className="md:max-w-84 h-24 max-[600px]:h-20 md:h-full border-t md:border-t-0 md:border-r border-[var(--border)] relative overflow-hidden"
        >
            <div className="max-[900px]:px-2 px-6 py-6 content-overlay h-full flex flex-row justify-center md:flex-col md:justify-between max-[900px]:text-sm max-[600px]:py-1">
                <div className="hidden md:block p-4" style={{ borderRadius: 'var(--rounded-element)' }}>
                    <h1 className="text-2xl font-bold">
                        <span className='hidden lg:inline-block'>
                            {myInfo.name}
                        </span>
                        <span className='inline-block lg:hidden max-[850px]:hidden'>
                            {myInfo.firstName}
                        </span>
                    </h1>
                </div>

                {/* Navigation */}
                <nav className="flex justify-between w-full md:block md:space-y-2 px-1">
                    {navItems.map((item, index) => (
                        <NavButtons
                            key={index}
                            item={item}
                            activeSection={activeSection}
                            handleChangeSection={handleChangeSection}
                        />
                    ))}
                </nav>

                {/* Download CV Button */}
                <div className="hidden md:block">
                    <div className="p-2" style={{ borderRadius: 'var(--rounded-element)' }}>
                        <button className="w-full px-4 py-3 bg-download-btn-bg text-download-btn-text hover:bg-download-btn-bg-hover transition-colors duration-200 font-medium pointer-events-auto" style={{ borderRadius: 'var(--rounded-element)' }} onClick={() => {
                            const link = document.createElement('a');
                            link.href = myInfo.contact.resume.link;
                            link.download = myInfo.contact.resume.value;
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                        }}>
                            <span className='max-[850px]:flex  text-center uppercase flex-col justify-center items-center gap-1'>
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