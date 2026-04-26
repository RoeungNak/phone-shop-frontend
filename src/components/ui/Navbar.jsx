import { useState } from "react";
import NavLink from "./NavLink";
import logo from "../../assets/images/logo_brand.png";
import User from "./User";
import { Link } from "react-router-dom";
import { Menu as MenuIcon, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-slate-800 text-white backdrop-blur-md px-6 py-3  font-serif">
      <div className="flex items-center justify-between">
        <Link to="/">
        <div className="flex items-center gap-2 text-sm opcity-40">
          <img className="w-10 h-10" src={logo} alt="logo" />
           LH COMPUTER SHOP
        </div>
        </Link>
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition md:hidden"
        >
          {open ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
        <div className="hidden md:flex items-center gap-6">
          <NavLink />
          <User />
        </div>
      </div>
      {open && (
        <div className="mt-4 flex flex-col gap-4 md:hidden">
          <NavLink onClick={() => setOpen(false)} />
          <User />
        </div>
      )}
    </div>
  );
};

export default Navbar;
