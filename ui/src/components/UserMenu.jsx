import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";

// The signed-on user and what they can do with their session. Only an
// administrator may update users, so the item is disabled for anyone else.
export default function UserMenu({ userId, role, onLogOut })
{
	const [open, setOpen] = useState(false);
	const container = useRef(null);
	const button = useRef(null);
	const administrator = role === "A";

	useEffect(() =>
	{
		if (!open) return;
		container.current.querySelector("[role=menuitem]")?.focus();
		const onPointerDown = event =>
		{
			if (!container.current?.contains(event.target)) setOpen(false);
		};
		document.addEventListener("pointerdown", onPointerDown);
		return () => document.removeEventListener("pointerdown", onPointerDown);
	}, [open]);

	function onKeyDown(event)
	{
		if (!open) return;
		if (event.key === "Escape")
		{
			setOpen(false);
			button.current.focus();
			return;
		}
		if (event.key === "Tab")
		{
			setOpen(false);
			return;
		}
		const items = [...container.current.querySelectorAll("[role=menuitem]")];
		const index = items.indexOf(document.activeElement);
		const target = { ArrowDown: (index + 1) % items.length,
			ArrowUp: (index <= 0 ? items.length : index) - 1,
			Home: 0, End: items.length - 1 }[event.key];
		if (target === undefined) return;
		event.preventDefault();
		items[target].focus();
	}

	return (
		<div className="user-menu" ref={ container } onKeyDown={ onKeyDown }>
			<button ref={ button } className="user-menu-button" type="button" aria-label={ "User menu for " + userId }
				aria-haspopup="menu" aria-expanded={ open } onClick={ () => setOpen(!open) }>
				<Icon name="profile" size={ 22 } />
				<span className="user-menu-id">{ userId }</span>
				<Icon name="chevronDown" size={ 16 } />
			</button>
			{open && <div className="user-menu-popup">
				<p className="user-menu-summary">
					<strong>{ userId }</strong>
					<span>{ administrator ? "Administrator" : "User" }</span>
				</p>
				<div role="menu" aria-label="User">
					{administrator
						? <a role="menuitem" tabIndex={ -1 }
							href={ "/admin/users?operation=update&userId=" + encodeURIComponent(userId) }>
							<Icon name="userUpdate" /><span>User properties</span>
						</a>
						: <span role="menuitem" tabIndex={ -1 } aria-disabled="true">
							<Icon name="userUpdate" />
							<span>User properties<small>Administrators only</small></span>
						</span>}
					<button role="menuitem" tabIndex={ -1 } type="button" onClick={ onLogOut }>
						<Icon name="logOut" /><span>Log out</span>
					</button>
				</div>
			</div>}
		</div>
	);
}
