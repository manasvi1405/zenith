// components/Header/Header.jsx
import React from 'react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import ProfileSection from './ProfileSection';

const Header = () => {
  return (
    <header className="header">
      <Logo />
      <SearchBar />
      <ProfileSection />
    </header>
  );
};

export default Header;