import { NavLink } from "react-router-dom";
import { AlchemyMark } from "../portfolio/ProjectArtwork";

const navItems = [{to:"/",label:"Home"},{to:"/projects",label:"Projects"},{to:"/about",label:"About"},{to:"/contact",label:"Contact"}];
export default function Navbar() {
  return <header className="folio-navbar"><nav className="folio-container folio-nav-inner" aria-label="Main navigation"><NavLink to="/" end className="folio-brand"><AlchemyMark className="folio-brand-mark"/><span>Walter Blundell</span></NavLink><div className="folio-nav-links">{navItems.map(item=><NavLink key={item.to} to={item.to} end={item.to==="/"} className={({isActive})=>isActive?"active":""}>{item.label}</NavLink>)}</div></nav></header>;
}
