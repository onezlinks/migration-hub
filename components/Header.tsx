import React from 'react';
import { BuildingIcon, ChevronDownIcon, BellIcon, UserCircleIcon, HelpCircleIcon } from './icons/Icons';

const Header: React.FC = () => {
  return (
    <header className="h-16 bg-background-light border-b border-background-lighter flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center">
        <button className="flex items-center p-2 rounded-lg hover:bg-background-lighter transition-colors">
          <BuildingIcon className="w-5 h-5 text-text-muted" />
          <span className="ml-2 font-semibold">Acme Inc.</span>
          <ChevronDownIcon className="w-4 h-4 ml-1 text-text-muted" />
        </button>
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-full hover:bg-background-lighter transition-colors">
          <BellIcon className="w-5 h-5 text-text-muted" />
        </button>
        <button className="p-2 rounded-full hover:bg-background-lighter transition-colors">
            <HelpCircleIcon className="w-5 h-5 text-text-muted" />
        </button>
        <button className="flex items-center p-1 rounded-full hover:bg-background-lighter transition-colors">
          <UserCircleIcon className="w-8 h-8 text-text-muted" />
        </button>
      </div>
    </header>
  );
};

export default Header;
