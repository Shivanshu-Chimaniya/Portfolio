import React, { useEffect, useState } from 'react';
import { myInfo } from '../../assets/data';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';
import ContactItem from '../parts/ContactItem';

const Contact: React.FC = () => {
    const [time, setTime] = useState(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }));
    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <SectionContainer >
            <Tile size="h-1/3 w-2/3 max-[600px]:h-5/16 max-[600px]:w-9/9" pos="top-0 left-0" animationDelay={0}>
                <div className="flex gap-2 mt-[1px]">
                    {myInfo.contact.icon}
                    <h1 className="text-4xl font-bold">
                        {myInfo.contact.title}
                    </h1>
                </div>
                <p className="text-sm mt-3 ms-1 opacity-60">{myInfo.contact.description}</p>
            </Tile>

            <Tile size="w-1/3 h-1/3" pos="top-0 right-0" padding="p-0" classes="max-[600px]:hidden" animationDelay={0}>
                <img
                    src={myInfo.pfp.url}
                    alt={myInfo.pfp.alt}
                    className="w-full h-full object-cover"
                    style={{ borderRadius: 'var(--rounded-tile)' }}
                />
            </Tile>

            <div className="absolute bottom-0 left-0 w-1/3 h-2/3 max-[600px]:w-3/9 max-[600px]:h-11/16 flex flex-col " >
                <div className="p-1  ">
                    <div className="p-4 h-full border-[var(--tile)] bg-[var(--tile)] border-2 shadow-(--tile-shadow)" style={{ borderRadius: 'var(--rounded-tile)' }}>
                        <span className="text-md font-semibold text-center ">
                            <span className="line-clamp-1 text-contact-c0">Available for</span>
                            <span className="line-clamp-1 text-contact-c1">Freelance</span >
                            <span className="line-clamp-1 text-contact-c2">Internships</span>
                            <span className="line-clamp-1 text-contact-c3 max-[600px]:line-clamp-2">Part-time projects</span>
                        </span>
                    </div>
                </div>
                <div className="grow">
                    <ContactItem contact={myInfo.contact.linkedIn} />
                </div>
                <div className="p-1   ">
                    <div className="p-4 h-full border-[var(--tile)] bg-[var(--tile)] border-2 shadow-(--tile-shadow)" style={{ borderRadius: 'var(--rounded-tile)' }}>
                        <span className="text-contact-c3 font-semibold">Time for me</span>
                        <p className="text-sm opacity-75 mt-1">{time}
                        </p>
                    </div>
                </div>
            </div>

            <div className="absolute top-1/3 right-0 w-2/3 h-2/3 max-[600px]:top-5/16 max-[600px]:w-6/9 max-[600px]:h-11/16" style={{ borderRadius: 'var(--rounded-tile)' }}>
                <div className="h-full" style={{ borderRadius: 'var(--rounded-tile)' }}>
                    <div className="grid grid-cols-2 grid-rows-3 h-full ">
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

export default Contact;