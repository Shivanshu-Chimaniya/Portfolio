import React, { useState } from 'react'

const ContactItem: React.FC<{ contact: any }> = ({ contact }) => {
    const [showFeedback, setShowFeedback] = useState(false);
    const [feedbackText, setFeedbackText] = useState('');
    const delay = 800;

    const handleClick = async () => {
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
        <div className="w-full h-full p-1 transition-all duration-300 cursor-pointer group relative">
            <div className={`flex flex-col items-center justify-center h-full border-[var(--tile)] bg-[var(--tile)] border-2 
                            transform shadow-(--tile-shadow) text-center transition-all duration-300 pointer-events-auto 
                            group-hover:bg-[var(--contact-item-hover)] group-hover:border-[var(--contact-item-hover)]`}
                style={{ borderRadius: 'var(--rounded-tile)' }}
                onClick={handleClick}>

                <div className={`mb-2 transition-all duration-300 transform group-hover:scale-105`}>
                    {contact.children}
                </div>
                <span className={`text-xs font-semibold transition-all duration-300 group-hover:scale-105`}>
                    {contact.name}
                </span>
                <span className={`text-xs opacity-60 mt-1 transition-all duration-300 max-[600px]:text-[9px] group-hover:scale-105`}>
                    {contact.value}
                </span>

            </div>

            {showFeedback && (
                <div className={`absolute inset-0 flex items-center justify-center
                    transition-all duration-500 ${showFeedback ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                    <div className="bg-green-500/90 text-xs font-semibold px-3 py-1
                        animate-pulse shadow-lg backdrop-blur-sm" style={{ borderRadius: 'var(--rounded-full)' }}>
                        {feedbackText}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ContactItem