import { useState } from 'react';
import './App.css';
import ContentContainer from './components/ContentContainer';
import Navbar from './components/sections/Navbar';
import { FaHome } from "react-icons/fa";
import { GrProjects } from "react-icons/gr";
import { SiHyperskill } from "react-icons/si";
import { FaBook } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { SlBadge } from "react-icons/sl";
import { GiPartyPopper } from "react-icons/gi";
import { changeTheme, configs, changeConfigs } from './util';
import GridBackground from './components/GridBackground';

function App() {
  changeTheme(localStorage.getItem("theme") || "dark");
  changeConfigs(localStorage.getItem("configs") == null ? configs : JSON.parse(localStorage.getItem("configs") || ""));

  const navItems = [
    { name: 'Home', icon: <FaHome className='h-full w-full' /> },
    { name: 'Projects', icon: <GrProjects className='h-full w-full' /> },
    { name: 'Skills', icon: <SiHyperskill className='h-full w-full' /> },
    { name: 'Experience', icon: <SlBadge className='h-full w-full' /> },
    { name: 'Education', icon: <FaBook className='h-full w-full' /> },
    { name: 'Contact', icon: <FaPhoneAlt className='h-full w-full' /> },
    { name: 'fun', icon: <GiPartyPopper className='h-full w-full' /> }
  ];
  const [activeSection, setActiveSection] = useState<typeof navItems[number]['name']>('Home');

  const handleChangeSection = (item: string) => {
    if (document.startViewTransition && configs.ViewTransition) {
      document.startViewTransition(() => setActiveSection(item));
      return;
    }
    setActiveSection(item);
  }

  const navigateToSection = (direction: 'next' | 'prev') => {
    const currentIndex = navItems.findIndex(item => item.name === activeSection);
    let newIndex;

    if (direction === 'next') {
      newIndex = currentIndex < navItems.length - 1 ? currentIndex + 1 : 0;
    } else {
      newIndex = currentIndex > 0 ? currentIndex - 1 : navItems.length - 1;
    }
    handleChangeSection(navItems[newIndex].name);
  }



  return (
    <div className="main-div flex flex-col-reverse md:flex-row h-full max-[600px]:h-lvh bg-bg text-text overflow-hidden max-[600px]:pb-20">
      {/* Sidebar */}
      <Navbar navItems={navItems} activeSection={activeSection} handleChangeSection={handleChangeSection} navigateToSection={navigateToSection} />

      {/* Main Content */}
      <div className="flex-1 md:min-w-2xl relative overflow-hidden">
        <div className="relative top-0 m-auto w-full h-full">
          <GridBackground />
          <ContentContainer
            activeSection={activeSection}
          />
        </div>
      </div>
    </div>
  )
}

export default App
