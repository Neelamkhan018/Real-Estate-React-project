import React, { useState } from 'react';
import './Header.css'
import { BiMenuAltRight } from 'react-icons/bi';
import {getMenuStyles} from '../../utils/Common'
import OutsideClickHandler from 'react-outside-click-handler'
import useHeaderColor from '../../Hooks/UseHeaderColor'


const header = () => {
  const [menuOpened , setMenuOpened] = useState (false);
  const headerColor = useHeaderColor();


  
  return (
    <section className="h-wrapper" style={{background: headerColor}}>
      <div className="flexCenter paddings innerWidth h-container">
        <img src="https://real-estate-web.pages.dev/logo.png" alt="logo" width={100}/>

    <OutsideClickHandler
    onOutsideClick={() => {
      setMenuOpened(false);
    }}
    >
        <div className="flexCenter h-menu" style={getMenuStyles(menuOpened)}>
          <a href="#Residencies">Residencies</a>
          <a href="#Our Values">Our Values</a>
          <a href="#Contact Us">Contact Us</a>
          <a href="#Get Started">Get Started</a>
          
          <button className='button'>
          <a href="mailto:neelamkhan1805@gmail.com">Contact Us</a>
          </button>
        </div>

        </OutsideClickHandler>

        <div className="menu-icon" onClick = {() => setMenuOpened ((prev) =>!prev)}>
        <BiMenuAltRight size={30}/>
      </div>
    </div>
  </section>
  );
};

export default header;
