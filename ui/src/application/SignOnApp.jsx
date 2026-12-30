import { useCallback, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./carddemo.css";
import AppIcon from "../components/AppIcon.jsx";
import NavBar from "../components/NavBar.jsx";
import TopBar from "../components/TopBar.jsx";
import { breadcrumbsFor, groupsForRole, homePath } from "./navigation.js";
import AccountListPage from "../screens/AccountListPage.jsx";
import SignOnPage from "../screens/SignOnPage.jsx";
import COUSR0A from "../screens/COUSR0A.jsx";
import COUSR1A from "../screens/COUSR1A.jsx";
import COUSR2A from "../screens/COUSR2A.jsx";
import COUSR3A from "../screens/COUSR3A.jsx";
import COTRN0A from "../screens/COTRN0A.jsx";
import COTRN1A from "../screens/COTRN1A.jsx";
import COTRN2A from "../screens/COTRN2A.jsx";
import CCRDLIA from "../screens/CCRDLIA.jsx";
import CCRDSLA from "../screens/CCRDSLA.jsx";
import CardUpdateCardUpdatePage from "../screens/CardUpdateCardUpdatePage.jsx";
import CACTVWA from "../screens/CACTVWA.jsx";
import CACTUPA from "../screens/CACTUPA.jsx";
import COBIL0A from "../screens/COBIL0A.jsx";
import CORPT0A from "../screens/CORPT0A.jsx";
import COPAU0A from "../screens/COPAU0A.jsx";
import COPAU1A from "../screens/COPAU1A.jsx";
import CTRTLIA from "../screens/CTRTLIA.jsx";
import CTRTUPA from "../screens/CTRTUPA.jsx";


const routes = new Map([
	["/accounts/list", { element: <AccountListPage />, access: "AUTHENTICATED" }],
	["/sign-on", { element: <SignOnPage />, access: "PUBLIC" }],
	["/admin/users", { element: <COUSR0A />, access: "ADMINISTRATOR" }],
	["/admin/users/new", { element: <COUSR1A />, access: "ADMINISTRATOR" }],
	["/admin/users?operation=update", { element: <COUSR2A />, access: "ADMINISTRATOR" }],
	["/admin/users?operation=delete", { element: <COUSR3A />, access: "ADMINISTRATOR" }],
	["/transactions", { element: <COTRN0A />, access: "AUTHENTICATED" }],
	["/transactions?operation=view", { element: <COTRN1A />, access: "AUTHENTICATED" }],
	["/transactions/new", { element: <COTRN2A />, access: "AUTHENTICATED" }],
	["/cards", { element: <CCRDLIA />, access: "AUTHENTICATED" }],
	["/cards?operation=view", { element: <CCRDSLA />, access: "AUTHENTICATED" }],
	["/cards?operation=update", { element: <CardUpdateCardUpdatePage />, access: "AUTHENTICATED" }],
	["/accounts", { element: <CACTVWA />, access: "AUTHENTICATED" }],
	["/accounts/update", { element: <CACTUPA />, access: "AUTHENTICATED" }],
	["/payments", { element: <COBIL0A />, access: "AUTHENTICATED" }],
	["/reports/new", { element: <CORPT0A />, access: "AUTHENTICATED" }],
	["/authorizations/pending", { element: <COPAU0A />, access: "AUTHENTICATED" }],
	["/authorizations/pending?operation=view", { element: <COPAU1A />, access: "AUTHENTICATED" }],
	["/admin/transaction-types", { element: <CTRTLIA />, access: "ADMINISTRATOR" }],
	["/admin/transaction-types?operation=maintain", { element: <CTRTUPA />, access: "ADMINISTRATOR" }]

]);
if (routes.size !== 20)
	throw new Error("Duplicate governed route");

// The navbar replaced the two menu pages. Sign-on still answers with their
// paths as its destination, so each leads to the page its users start on.
const retiredMenus = new Map([["/menu", homePath("U")], ["/admin", homePath("A")]]);
const collapsedSetting = "carddemo.navbar.collapsed";
const noGroups = [];

function PageUnavailable()
{
	return <main><h1>Page unavailable</h1></main>;
}

// The frame around every signed-on page. It is drawn before the session is
// known, so moving between pages does not make the bars flicker.
function AuthenticatedPage({ pageKey, session, onLogOut, children })
{
	const [collapsed, setCollapsed] = useState(() =>
		window.localStorage.getItem(collapsedSetting) === "true");
	const [navOpen, setNavOpen] = useState(false);
	const closeNav = useCallback(() => setNavOpen(false), []);
	const groups = useMemo(() => session ? groupsForRole(session.role) : noGroups, [session]);

	function toggleCollapsed()
	{
		window.localStorage.setItem(collapsedSetting, String(!collapsed));
		setCollapsed(!collapsed);
	}

	return (
		<div className="authenticated-page">
			<TopBar title="CardDemo" homeHref={ homePath(session?.role) }
				breadcrumbs={ breadcrumbsFor(pageKey) } session={ session } onLogOut={ onLogOut }
				navOpen={ navOpen } onToggleNav={ () => setNavOpen(!navOpen) } />
			<div className="page-body">
				<NavBar groups={ groups } activeKey={ pageKey }
					collapsed={ collapsed } onToggle={ toggleCollapsed }
					open={ navOpen } onClose={ closeNav } />
				<div className="page-content">{ children }</div>
			</div>
		</div>
	);
}

function PublicPage({ children })
{
	return (
		<div className="public-page">
			<p className="public-brand"><AppIcon size={ 44 } /><span>CardDemo</span></p>
			{ children }
		</div>
	);
}

function governedRouteKey(location)
{
	if (location.pathname === "/") return "/sign-on";
	const operation = new URLSearchParams(location.search).get("operation");
	return operation == null ? location.pathname
		: location.pathname + "?operation=" + encodeURIComponent(operation);
}

export default function SignOnApp()
{
	const [session, setSession] = useState(null);
	const pageKey = governedRouteKey(window.location);
	const route = routes.get(pageKey);
	const redirect = retiredMenus.get(pageKey);
	const logOut = async () =>
	{
		try
		{
			await fetch("/api/authentication/logout", {
				method: "DELETE", credentials: "same-origin"
			});
		}
		finally
		{
			window.location.assign("/sign-on");
		}
	};

	useEffect(() =>
	{
		if (redirect) window.location.replace(redirect);
	}, [redirect]);

	useEffect(() =>
	{
		const label = breadcrumbsFor(pageKey).at(-1)?.label;
		document.title = label ? label + " · CardDemo" : "CardDemo";
	}, [pageKey]);

	useEffect(() =>
	{
		if (!route || route.access === "PUBLIC") return;
		fetch("/api/session-context", { credentials: "same-origin" })
			.then(response => response.ok ? response.json() : { authenticated: false, role: "" })
			.then(setSession)
			.catch(() => setSession({ authenticated: false, role: "" }));
	}, [route]);

	if (redirect) return null;
	if (!route) return <PageUnavailable />;
	if (route.access === "PUBLIC")
		return <PublicPage>{ route.element }</PublicPage>;
	if (session != null && !session.authenticated)
		return <PublicPage><main><h1>Sign on required</h1><a href="/sign-on">Sign on</a></main></PublicPage>;
	return (
		<AuthenticatedPage pageKey={ pageKey } session={ session } onLogOut={ logOut }>
			{session == null
				? <p className="page-loading" role="status">Loading…</p>
				: route.access === "ADMINISTRATOR" && session.role !== "A"
					? <main><h1>Access denied</h1></main>
					: route.element}
		</AuthenticatedPage>
	);
}

createRoot(document.getElementById("root")).render(<SignOnApp />);
