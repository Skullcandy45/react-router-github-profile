import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const navClass = ({ isActive }) =>
    `block py-2 pr-4 pl-3 duration-200 border-b ${
      isActive ? "text-orange-700" : "text-gray-700"
    } border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`;

  return (
    <header className="shadow sticky z-50 top-0">
      <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          <Link to="/" className="flex items-center">
            <img
              src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
              className="mr-3 h-12"
              alt="Logo"
            />
          </Link>

          <div className="flex items-center lg:order-2">
            <button className="text-gray-800 font-medium text-sm px-4 py-2">
              Log in
            </button>
            <button className="text-white bg-orange-700 font-medium text-sm px-4 py-2 rounded-lg">
              Get started
            </button>
          </div>

          <div className="hidden lg:flex lg:w-auto lg:order-1">
            <ul className="flex flex-col lg:flex-row lg:space-x-8 mt-4 lg:mt-0 font-medium">
              <li>
                <NavLink to="/" className={navClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={navClass}>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={navClass}>
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink to="/user/Skullcandy45" className={navClass}>
                  User
                </NavLink>
              </li>
              <li>
                <NavLink to="/github" className={navClass}>
                  GitHub
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
