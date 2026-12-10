import React from 'react';
import { TraceNavbar } from '../../Home/App';

export const Header: React.FC = () => {
  return <TraceNavbar activeKey="community" fixed overlayHero />;
};

export default Header;
