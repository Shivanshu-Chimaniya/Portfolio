import React from 'react';
import Contact from './sections/Contact';
import Education from './sections/Education';
import Experience from './sections/Experience';
import Home from './sections/Home';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Fun from './sections/Fun';

interface ContentContainerProps {
    activeSection: string;
}

const ContentContainer: React.FC<ContentContainerProps> = ({ activeSection }) => {
    const renderContent = (section: string) => {
        switch (section) {
            case 'Home':
                return <Home />;
            case 'Projects':
                return <Projects />;
            case 'Skills':
                return <Skills />;
            case 'Contact':
                return <Contact />;
            case 'Education':
                return <Education />;
            case 'Experience':
                return <Experience />;
            case 'fun':
                return <Fun />
            default:
                return <Home />;
        }
    };

    return (
        <div className="flex items-center justify-center h-full w-full pointer-events-none max-[600px]:p-2 ">
            <div className="bg-black/10 backdrop-blur-lg rounded-lg min-[600px]:aspect-square min-[600px]:w-[576px] overflow-hidden max-[300px]:w-full min-[300px]:max-[600px]:h-full aspect-9/16 relative">
                {/* Main content */}
                <div className="h-full w-full">
                    {renderContent(activeSection)}
                </div>
            </div>
        </div>
    );
};

export default ContentContainer;