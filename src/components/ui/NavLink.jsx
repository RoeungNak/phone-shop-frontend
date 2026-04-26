import { Link } from "react-router-dom";

const NavLink = ({ onClick }) => {
  const Links = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Accessories",
      path: "/accessories",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Services",
      path: "/services",
    },
  ];
  return (
    <ul className="flex items-center gap-3">
      {Links.map(({ name, path }) => {
        return (
          <Link key={name} to={path}>
            <li
              className="hover:text-mauve-500 transition-colors"
              onClick={onClick}
            >
              {name}
            </li>
          </Link>
        );
      })}
    </ul>
  );
};

export default NavLink;
