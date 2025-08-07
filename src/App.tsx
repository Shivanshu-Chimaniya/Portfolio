import { useState } from 'react';
import './App.css';
import ContentContainer from './components/ContentContainer';
import GridBackground from './components/GridBackground';
import Navbar from './components/sections/Navbar';
import { FaHome } from "react-icons/fa";
import { GrProjects } from "react-icons/gr";
import { SiHyperskill } from "react-icons/si";
import { FaBook } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { SlBadge } from "react-icons/sl";
import { GiPartyPopper } from "react-icons/gi";

function App() {
  const navItems = [
    { name: 'Home', icon: <FaHome className='h-full w-full' /> },
    { name: 'Projects', icon: <GrProjects className='h-full w-full' /> },
    { name: 'Skills', icon: <SiHyperskill className='h-full w-full' /> },
    { name: 'Experience', icon: <SlBadge className='h-full w-full' /> },
    { name: 'Education', icon: <FaBook className='h-full w-full' /> },
    { name: 'Contact', icon: <FaPhoneAlt className='h-full w-full' /> },
    { name: 'fun', icon: <GiPartyPopper className='h-full w-full' /> }
  ];
  const [activeSection, setActiveSection] = useState('Home');

  const handleChangeSection = (item: string) => {
    setActiveSection(item);
  }

  return (
    <div className="flex flex-col-reverse md:flex-row h-full max-[600px]:h-lvh bg-black text-white overflow-hidden max-[600px]:pb-20">
      {/* Sidebar */}
      <Navbar navItems={navItems} activeSection={activeSection} handleChangeSection={handleChangeSection} />

      {/* Main Content */}
      <div className="flex-1 md:min-w-2xl relative overflow-hidden">
        <div className="relative h-full">
          <div className="max-[600px]:hidden contents">
            <GridBackground />
          </div>
          <ContentContainer activeSection={activeSection} />
        </div>
      </div>
    </div>
  )
}

export default App
