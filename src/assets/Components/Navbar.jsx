import { Menu, X } from 'lucide-react';
import { useState } from "react"

const Navbar = () => {
    const [active, setActive] = useState("hero")
    const navLinks = [
        {name: 'Home', href:"#hero"},
        {name: 'About', href: "#about"},
        {name: 'Skills', href:"#skills"},
        {name: 'Projects', href: "#projects"},
        {name: 'Contact', href: "#contact"}
    ]
    const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm px-5 sm:px-10 lg:px-20">
        <div className="flex justify-between items-center h-[65px] w-full">
            <h1 className="font-heading font-bold text-xl text-gray-800">
                Temzy<span className="text-violet">.codes</span>
            </h1>
            <div className="hidden lg:flex space-x-8">
                {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setActive(link.name)} className={`transition hover:text-violet ${active === link.name? "text-violet underline": "text-gray-500"}`} >
                    {link.name}
                </a>
                ))}
            </div>
            <a href="#contact" className="hidden lg:block">
                <button className="bg-violet text-white font-bold px-4 h-[35px] rounded-md hover:bg-plum transition">
                    Let's talk
                </button>
            </a>
           <button className="lg:hidden text-violet" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
                {menuOpen ? <X size={27} /> : <Menu size={27} />}
            </button>
       </div>

       {menuOpen && (
            <div className="lg:hidden absolute top-[65px] left-0 w-full bg-white shadow-md px-6 py-6 flex flex-col gap-5">
                {navLinks.map((link) => (
                    <a key={link.name} href={link.href} onClick={() => { setActive(link.name); setMenuOpen(false);
                    }}
                    className={`transition hover:text-violet ${
                        active === link.name
                            ? "text-violet font-semibold"
                            : "text-gray-500"
                    }`}>
                        {link.name}
                    </a>
                 ))}
                <a href="#contact" onClick={() => setMenuOpen(false)}>
                    <button className="bg-violet text-white font-bold px-4 py-2 rounded-md w-full hover:bg-plum transition">
                        Let's talk
                    </button>
                </a>
            </div>
         )}

    </nav>
  )
}

export default Navbar