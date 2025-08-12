import React, { useState, useEffect } from 'react';
import { changeTheme } from "../../util";
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';
import PlaceHolder from '../parts/PlaceHolder';
import { configs, changeConfigs } from '../../util';

const Home: React.FC = ({ }) => {
    const [isViewTransitionsEnabled, setIsViewTransitionsEnabled] = useState(configs.ViewTransition);
    return (
        <SectionContainer >
            <Tile pos="top-0 left-0" size="w-1/1 h-1/3" animationDelay={0}>
                <h2 className="text-2xl text-center font-bold mb-4">Choose Theme</h2>
                <div className="flex flex-wrap justify-center gap-4 text-sm">
                    <button
                        onClick={() => changeTheme('dark')}
                        data-theme="dark"
                        className="px-3 py-2 font-[Mozilla Headline] bg-gray-950 text-white  transition-colors duration-200 border-2 border-gray-950 pointer-events-auto rounded"
                    >
                        Dark Theme
                    </button>
                    <button
                        onClick={() => changeTheme('light')}
                        data-theme="light"
                        className="px-3 py-2 font-[Mozilla Headline] bg-white text-black hover:bg-white transition-colors duration-200 border-2 pointer-events-auto rounded"
                    >
                        Light Theme
                    </button>
                    <button
                        onClick={() => changeTheme('retro')}
                        className="px-3 py-2 font-[Roboto Slab] bg-sky-400 text-white hover:bg-sky-500 transition-colors duration-200 border-[3px] border-gray-900 pointer-events-auto shadow-[3px_3px_0px_black]"
                    >
                        Retro Theme
                    </button>

                </div>
            </Tile>
            <Tile pos="top-1/3 left-0" size="w-1/1 h-1/3" animationDelay={0}>
                <h2 className="text-2xl text-center font-bold mb-4">View Transition</h2>
                <div className="flex flex-wrap justify-center items-center space-x-4 text-sm">
                    <span className="text-lg relative font-medium">OFF<span className="absolute left-1/2 -translate-x-[50%] -bottom-2 text-[7px]">Fast</span> </span>
                    <button
                        onClick={() => {
                            if (!document.startViewTransition) {
                                return
                            }
                            setIsViewTransitionsEnabled(!isViewTransitionsEnabled);
                            changeConfigs({ ...configs, ViewTransition: !isViewTransitionsEnabled })
                        }}
                        className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-300 focus:outline-none pointer-events-auto 
                            ${isViewTransitionsEnabled
                                ? 'bg-teal-500'
                                : 'bg-gray-300'
                            }`}
                    >
                        <span
                            className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-lg transition-transform duration-300 ${isViewTransitionsEnabled ? 'translate-x-9' : 'translate-x-1'
                                }`}
                        />
                    </button>
                    <div className="text-lg relative font-medium">ON<div className="absolute left-1/2 -translate-x-[50%] -bottom-2 text-[7px]">Smooth</div></div>
                </div>

            </Tile>
            <Tile pos="top-2/3 left-0" size="w-1/1 h-1/3" animationDelay={0}>
                <PlaceHolder />
            </Tile>
        </SectionContainer >
    );
};

export default Home;