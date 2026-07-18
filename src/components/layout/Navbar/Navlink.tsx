import { Link } from "react-router";
import { navItems } from "../navItems";

const Navlink = () => {
  return (
    <div>
      {navItems.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className="mr-4
                    text-sm
                   text-neutral-400 
                   hover:text-white
                   "
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
};
export default Navlink;
