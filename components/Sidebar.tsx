import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAVIGATION_LINKS, BOTTOM_NAVIGATION_LINKS } from '../constants';
import { ShuffleIcon } from './icons/Icons';

const Sidebar: React.FC = () => {
  const linkClasses = "flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors";
  const activeLinkClasses = "bg-background-light text-text-primary";
  const inactiveLinkClasses = "text-text-muted hover:bg-background-light hover:text-text-primary";

  return (
    <aside className="w-64 flex-shrink-0 bg-background-light border-r border-background-lighter flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-background-lighter">
        <ShuffleIcon className="w-8 h-8 text-brand-primary" />
        <span className="ml-3 text-lg font-bold">Migration Hub</span>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-1">
        {NAVIGATION_LINKS.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
          >
            <span className="mr-3">{link.icon}</span>
            {link.name}
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-background-lighter space-y-1">
         {BOTTOM_NAVIGATION_LINKS.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
          >
            <span className="mr-3">{link.icon}</span>
            {link.name}
          </NavLink>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
