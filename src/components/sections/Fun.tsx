import React from 'react';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';
import PlaceHolder from '../parts/PlaceHolder';

const Home: React.FC = () => {
    return (
        <SectionContainer>
            <Tile pos="top-0 left-0" size="w-1/1 h-1/1">
                <PlaceHolder />
            </Tile>
        </SectionContainer>
    );
};


export default Home;