import React, { useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';
import Header from '../components/Header/Header';
import ParallaxBackground from '../components/Parallax/ParallaxBackground';

const MainLayout = () => {
  const [open, setOpen] = useState(false);
  const scrollRef = useRef(null);

  return (
    <div className="app-shell parallax-wrap">
      <ParallaxBackground scrollTarget={scrollRef} />
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="content-area">
        <Header onSidebarToggle={() => setOpen((o) => !o)} />
        <div className="page-scroll" ref={scrollRef}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
