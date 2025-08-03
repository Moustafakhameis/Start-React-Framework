// import { Link, NavLink } from "react-router-dom";
// import navbarCSS from "./navbar.module.css";


// export default function Navbar() {
//   return (
//     <nav className={navbarCSS.navbarBG + " navbar navbar-expand-lg fixed-top pt-2 pb-3"}>
//       <div className="container">
//         <Link className={navbarCSS.navbarTitle} to={"/home"}>
//           Start Framework
//         </Link>
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarSupportedContent"
//           aria-controls="navbarSupportedContent"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>
//         <div className="collapse navbar-collapse" id="navbarSupportedContent">
//           <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
//             <li className="nav-item">
//               <NavLink className={navbarCSS.navLink} to="/about">
//                 About
//               </NavLink>
//             </li>
//             <li className="nav-item">
//               <NavLink className={navbarCSS.navLink} to="/portfolio">
//                 Portfolio
//               </NavLink>
//             </li>
//             <li className="nav-item">
//               <NavLink className={navbarCSS.navLink} to="/contact">
//                 Contact
//               </NavLink>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }




import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import navbarCSS from "./navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={
      `${navbarCSS.navbarBG} navbar navbar-expand-lg fixed-top 
      ${scrolled ? "p-0" : "pt-2 pb-3"}`
    }>
      <div className="container">
        <Link className={navbarCSS.navbarTitle} to="/home">
          Start Framework
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className={navbarCSS.navLink} to="/about">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navbarCSS.navLink} to="/portfolio">
                Portfolio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navbarCSS.navLink} to="/contact">
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}




