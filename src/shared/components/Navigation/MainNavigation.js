import React, { useState } from "react";
import { Link } from "react-router-dom";
import MainHeader from "./MainHeader";
import NavLinks from "./NavLinks";
import SideDrawer from "./SideDrawer";
import Backdrop from "../UIElements/Backdrop";
import "./MainNavigation.css";

const MainNavigation = (props) => {
  const [drawerIsOpen, setDrawerIsOpen] = useState(false);

  const openDrawer = () => {
    setDrawerIsOpen(true);
  };

  const closeDrawer = () => {
    setDrawerIsOpen(false);
  };

  return (
    <React.Fragment>
      {drawerIsOpen && <Backdrop onClick={closeDrawer} />}

      <SideDrawer
        show={drawerIsOpen}
        className="main-navigation__drawer-nav"
        onClick={closeDrawer}
      >
        <NavLinks />
      </SideDrawer>

      <MainHeader>
        <button
          type="button"
          className="main-navigation__menu-btn"
          onClick={openDrawer}
          aria-label={drawerIsOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={drawerIsOpen}
          aria-controls="mobile-nav-drawer"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <div className="main-navigation__title">
          <Link to="/" style={{
            display: 'flex', alignItems: 'center'
          }}>
            <img
              src="/favplaces.png"
              alt=""
              width="40"
              height="40"
              decoding="async"
              style={{ width: '2.5rem', height: '2.5rem', objectFit: 'contain' }}
            />
            FavPlaces
          </Link>
        </div>
        <nav className="main-navigation__header-nav" aria-label="Primary navigation">
          <NavLinks />
        </nav>
      </MainHeader>
    </React.Fragment >
  );
};

export default MainNavigation;
