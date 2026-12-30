import AppIcon from "./AppIcon.jsx";
import Breadcrumbs from "./Breadcrumbs.jsx";
import Icon from "./Icon.jsx";
import UserMenu from "./UserMenu.jsx";
import "./TopBar.css";

// Without a session (while it loads) the bar shows only the application.
export default function TopBar({ title, homeHref, breadcrumbs, session, onLogOut, navOpen, onToggleNav })
{
	return (
		<header className="topbar">
			<button className="topbar-nav-button" type="button" onClick={ onToggleNav }
				aria-label="Navigation" aria-expanded={ navOpen } aria-controls="navbar">
				<Icon name="menu" size={ 22 } />
			</button>
			<a className="topbar-brand" href={ homeHref }>
				<AppIcon />
				<span>{ title }</span>
			</a>
			<Breadcrumbs items={ breadcrumbs } />
			{session && <UserMenu userId={ session.userId } role={ session.role } onLogOut={ onLogOut } />}
		</header>
	);
}
