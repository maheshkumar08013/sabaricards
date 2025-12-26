"use client";
import {useState, useEffect}    from 'react';
const menuItems = [
    "Home",
    "About",
    "Services",
    "Contact"
];


export default function Navbar() {
    const [activeMenuItem, setActiveItem] = useState<string | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);
const handleLogoClick = () => {
setActiveItem(null);
window.scrollTo({ top: 0, behavior: 'smooth' });
}
const toggleMenu = () => {
    setMenuOpen(!menuOpen);
};
    return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-(--body-color) transition-all duration-500 bg-white syne shadow-md">
<div className='flex justify-between items-center p-4 max-w-7xl mx-auto'>
    <div className="flex flex-col leading-tight">
<button onClick={handleLogoClick}>
    <span className="block   mb-1 text-black">Sabari Cards</span>
</button>
    </div>
    {/* Menu Items */}
    <ul className="hidden lg:flex text-lg item-center text-black font-medium syne gap-8">
        {menuItems.map((item,i) => (
            <li key={i}>
                <button className={'relative nav-menu transistion-all duration-300 cursor-pointer${activeMenuItem === item ? "active-nav text-cyan-400" : "text-white"}'}>{item}</button>
            </li>
        ))} 
        </ul>
        {/*Social Icons */}
        <div className="flex item-center gap-3">
            < a href="#" className="  w-10 h-10 flex-item">
            <i className="bi bi-facebook text-2xl hover:text-(--primary) transition-colors duration-300 text-black"></i>
            </a>
              < a href="#" className="  w-10 h-10 flex-item">
            <i className="bi bi-instagram text-2xl hover:text-(--primary) transition-colors duration-300 text-black"></i>
            </a>
              < a href="#" className=" w-10 h-10 flex-item">
            <i className="bi bi-youtube text-2xl hover:text-(--primary) transition-colors duration-300 text-black"></i>
            </a>
        </div>
        <button className="text-white text-3xl lg:hidden focus:outline-none transition-transform duration-300 hover:scale-110 text-black">
<i className={'bi${menuOpen ?"bi-x" : "bi-list"}'}></i>
            
        </button>
</div>

    </nav>
    );
}
