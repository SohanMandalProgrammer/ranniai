
import React from 'react';

const ChefIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.5 12.042c1.352-2.115 2.123-5.32 2.123-5.32s-1.42.342-3.623.342c-2.203 0-3.623-.342-3.623-.342s.771 3.205 2.123 5.32c-3.535 1.545-6 4.363-6 7.958h18c0-3.595-2.465-6.413-6-7.958zm-4.5-1.042s.423-4.137 2-4.5c.394-.09.816-.142 1.25-.142.434 0 .856.052 1.25.142 1.577.363 2 4.5 2 4.5s-1.423-.5-3.25-.5-3.25.5-3.25.5z"/>
    </svg>
);

const Header: React.FC = () => {
    return (
        <header className="w-full text-center py-8">
            <div className="flex justify-center items-center gap-4 mb-2">
                <ChefIcon />
                <h1 className="text-5xl font-bold text-gray-800 tracking-tight">Pantry Chef</h1>
            </div>
            <p className="text-lg text-gray-500">What culinary creations are hiding in your kitchen?</p>
        </header>
    );
};

export default Header;
