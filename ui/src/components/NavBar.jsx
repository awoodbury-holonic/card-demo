import { useEffect, useRef } from "react";
import Icon from "./Icon.jsx";
import "./NavBar.css";

// The application's navigation, grouped by context. Collapsed, it is a rail of
// icons; on a narrow screen it is instead a drawer that `open` shows.
export default function NavBar({ groups, activeKey, collapsed, onToggle, open, onClose })
{
	const activeLink = useRef(null);

	useEffect(() =>
	{
		activeLink.current?.scrollIntoView({ block: "nearest" });
	}, [activeKey, groups]);

	useEffect(() =>
	{
		if (!open) return;
		const onKeyDown = event => { if (event.key === "Escape") onClose(); };
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open, onClose]);

	const toggleLabel = collapsed ? "Expand navigation" : "Collapse navigation";
	return (
		<>
			{open && <div className="navbar-backdrop" onClick={ onClose } />}
			<nav id="navbar" aria-label="Main"
				className={ "navbar" + (collapsed ? " navbar-collapsed" : "") + (open ? " navbar-open" : "") }>
				<div className="navbar-groups">
					{groups.map(group => (
						<section className="navbar-group" key={ group.id } aria-labelledby={ "navbar-" + group.id }>
							<h2 id={ "navbar-" + group.id }><span>{ group.label }</span></h2>
							<ul>
								{group.pages.filter(page => !page.parent).map(page =>
								{
									const active = page.key === activeKey;
									const current = active || group.pages.some(child =>
										child.key === activeKey && child.parent === page.key);
									return (
										<li key={ page.key }>
											<a ref={ current ? activeLink : null } href={ page.key }
												className={ current ? "navbar-link navbar-link-current" : "navbar-link" }
												aria-current={ active ? "page" : undefined }
												title={ collapsed ? page.label : undefined }>
												<Icon name={ page.icon } />
												<span className="navbar-label">{ page.label }</span>
											</a>
										</li>
									);
								})}
							</ul>
						</section>
					))}
				</div>
				<button className="navbar-toggle" type="button" onClick={ onToggle }
					aria-expanded={ !collapsed } aria-controls="navbar" title={ toggleLabel }>
					<Icon name={ collapsed ? "expand" : "collapse" } />
					<span className="navbar-label">{ toggleLabel }</span>
				</button>
			</nav>
		</>
	);
}
