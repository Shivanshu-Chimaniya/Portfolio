import React from 'react';
import { myInfo } from '../../assets/data';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';

const Contact: React.FC = () => {
    const [time, setTime] = React.useState(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }));
    React.useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <SectionContainer>
            <Tile size="h-1/3 w-2/3 max-[600px]:h-5/16 max-[600px]:w-9/9" pos="top-0 left-0">
                <div className="flex gap-2 mt-[1px]">
                    {myInfo.contact.icon}
                    <h1 className="text-4xl font-bold">
                        {myInfo.contact.title}
                    </h1>
                </div>
                <p className="text-sm mt-3 ms-1 opacity-60">{myInfo.contact.description}</p>
            </Tile>

            {/* Profile Image - Center */}
            <Tile size="w-1/3 h-1/3" pos="top-0 right-0" padding="p-0" classes="max-[600px]:hidden">
                <img
                    src={myInfo.pfp.url}
                    alt={myInfo.pfp.alt}
                    className="w-full h-full object-cover rounded-lg"
                />
            </Tile>

            <div className="absolute bottom-0 left-0 w-1/3 h-2/3 max-[600px]:w-3/9 max-[600px]:h-11/16 flex flex-col" >
                <div className="p-1">
                    <div className="p-4 h-full rounded-lg border-white/10 bg-white/10 border-2">
                        <span className="text-slate-300 text-md font-semibold text-center ">
                            <span className="line-clamp-1 text-slate-300">Available for</span>
                            <span className="line-clamp-1 text-blue-300">Freelance</span >
                            <span className="line-clamp-1 text-emerald-300">Internships</span>
                            <span className="line-clamp-1 text-purple-300 max-[600px]:line-clamp-2">Part-time projects</span>
                        </span>
                    </div>
                </div>
                <div className="grow">
                    <ContactItem contact={myInfo.contact.linkedIn} />
                </div>
                <div className="p-1">
                    <div className="p-4 h-full rounded-lg border-white/10 bg-white/10 border-2">
                        <span className="text-purple-400 font-semibold">Time for me</span>
                        <p className="text-sm opacity-75 mt-1">{time}
                        </p>
                    </div>
                </div>
            </div>

            <div className="absolute top-1/3 right-0 w-2/3 h-2/3 max-[600px]:top-5/16 max-[600px]:w-6/9 max-[600px]:h-11/16 rounded-lg" >
                <div className="h-full rounded-lg">
                    <div className="grid grid-cols-2 grid-rows-3 h-full">
                        <ContactItem contact={myInfo.contact.phone} />
                        <ContactItem contact={myInfo.contact.email} />
                        <ContactItem contact={myInfo.contact.github} />
                        <ContactItem contact={myInfo.contact.instagram} />
                        <ContactItem contact={myInfo.contact.resume} />
                        <ContactItem contact={myInfo.contact.location} />
                    </div>
                </div>
            </div>
        </SectionContainer >

    );
};

const ContactItem: React.FC<{ contact: any }> = ({ contact }) => {
    const [isClicked, setIsClicked] = React.useState(false);
    const [showFeedback, setShowFeedback] = React.useState(false);
    const [feedbackText, setFeedbackText] = React.useState('');
    const delay = 800;

    const handleClick = async () => {
        setIsClicked(true);
        setTimeout(() => setIsClicked(false), 200);

        switch (contact.name) {
            case 'Phone':
                try {
                    await navigator.clipboard.writeText(contact.value);
                    setFeedbackText('Copied!');
                    setShowFeedback(true);
                    setTimeout(() => setShowFeedback(false), delay);
                } catch (err) {
                    console.error('Failed to copy phone number:', err);
                    setFeedbackText('Copy failed');
                    setShowFeedback(true);
                    setTimeout(() => setShowFeedback(false), delay);
                }
                break;
            case 'Download CV':
                // Download resume.pdf
                const link = document.createElement('a');
                link.href = contact.link;
                link.download = contact.value;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                setFeedbackText('Downloading...');
                setShowFeedback(true);
                setTimeout(() => setShowFeedback(false), delay);
                break;
            default:
                window.open(contact.link, '_blank');
                setFeedbackText(`Opening ${contact.name}...`);
                setShowFeedback(true);
                setTimeout(() => setShowFeedback(false), delay);
        }
    };

    return (
        <div className="w-full h-full rounded-lg p-1 transition-all duration-300 pointer-events-auto cursor-pointer group relative">
            <div className={`flex items-center justify-center rounded-lg h-full border-white/10 bg-white/10 border-2 
                group-hover:bg-white/20 group-hover:border-white/20 group-hover:shadow-lg
                transition-all duration-300 transform p-1`}
                onClick={handleClick}>
                <div className="flex flex-col items-center text-center transition-all duration-300">
                    <div className={`mb-2 transition-all duration-300 transform
                        ${isClicked ? 'scale-90' : 'group-hover:scale-110 group-hover:-translate-y-1'}`}>
                        {contact.children}
                    </div>
                    <span className={`text-xs font-semibold transition-all duration-300
                        ${isClicked ? 'text-white' : 'group-hover:text-white group-hover:scale-105'}`}>
                        {contact.name}
                    </span>
                    <span className={`text-xs opacity-60 mt-1 transition-all duration-300 max-[600px]:text-[9px] 
                        ${isClicked ? 'opacity-80 text-white' : 'group-hover:opacity-80 group-hover:text-gray-200'}`}>
                        {contact.value}
                    </span>
                </div>
            </div>

            {showFeedback && (
                <div className={`absolute inset-0 flex items-center justify-center pointer-events-none
                    transition-all duration-500 ${showFeedback ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                    <div className="bg-green-500/90 text-white text-xs font-semibold px-3 py-1 rounded-full
                        animate-pulse shadow-lg backdrop-blur-sm">
                        {feedbackText}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Contact;