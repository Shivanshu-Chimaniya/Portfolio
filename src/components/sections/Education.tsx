import React from 'react';
import { myInfo } from '../../assets/data';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';
import EducationItem from '../parts/EducationItem';
import PlaceHolder from '../parts/PlaceHolder';
import CertificateItem from '../parts/CertificateItem';
import {code} from '../../assets/data';

const Education: React.FC = () => {
    return (
        <SectionContainer>
            <Tile size="w-2/3 h-6/10 max-[600px]:w-9/9 max-[600px]:h-8/16" pos="left-0 top-0" classes='flex flex-col' animationDelay={0}>
                <h1 className=" text-2xl font-semibold mb-4">Academics</h1>
                <div className="flex flex-col justify-between grow">
                    {myInfo.education.map((edu, index) => (
                        <EducationItem key={index} education={edu} />
                    ))}
                </div>
            </Tile>

            <Tile size="w-1/3 h-6/10 max-[600px]:w-9/9 max-[600px]:h-7/32" pos="top-0 right-0 max-[600px]:top-8/16">
                <pre>
                    <code>
                        {code.code}
                    </code>
                </pre>
            </Tile>

            <div className="absolute bottom-0 right-0 w-full h-4/10 max-[600px]:h-9/32 grid grid-cols-2">
                {myInfo.certifications.map((cert, index) => (
                    <CertificateItem key={index} certificate={cert} />
                ))}
            </div>
        </SectionContainer>
    );
};

export default Education;