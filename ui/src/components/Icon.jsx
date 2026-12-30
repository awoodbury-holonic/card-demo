// Line icons on a 24 x 24 grid, drawn in the current text color.
const person = <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6 1.2 0 2.3.3 3.3.7" /></>;
const card = <path d="M21 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h6M3 9.5h18" />;
const pencil = <path d="m14 20 .6-2.6 5-5a1.4 1.4 0 0 1 2 2l-5 5L14 20Z" />;
const lens = <><circle cx="17" cy="16.5" r="3" /><path d="m19.2 18.7 2.3 2.3" /></>;

const icons = {
	accountList: <><path d="m3 9 9-5 9 5H3Z" /><path d="M5.5 12v5M10 12v5M14 12v5M18.5 12v5M3 20h18" /></>,
	accountView: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="8.5" cy="11" r="2" /><path d="M5.5 16c.5-1.5 1.6-2.2 3-2.2s2.5.7 3 2.2M14.5 10H18M14.5 14H18" /></>,
	accountUpdate: <><path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M8 9h8M8 13h4" />{ pencil }</>,
	cardList: <><rect x="3" y="9" width="18" height="11" rx="2" /><path d="M3 13h18M5.5 6h13M8 3h8" /></>,
	cardView: <>{ card }{ lens }</>,
	cardUpdate: <>{ card }{ pencil }</>,
	transactionList: <path d="M7 4v16M7 4 3.5 7.5M7 4l3.5 3.5M17 20V4M17 20l-3.5-3.5M17 20l3.5-3.5" />,
	transactionView: <><path d="M18 10V3l-2.5 1.5L13 3l-2.5 1.5L8 3 5 4.5V21l2.5-1.5L10 21M9 9h5M9 13h3" />{ lens }</>,
	transactionAdd: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>,
	transactionReport: <path d="M4 3v18h17M8 17v-5M12.5 17V7M17 17v-8" />,
	billPayment: <><rect x="2.5" y="6" width="19" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 10v4M18 10v4" /></>,
	authorizationList: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
	authorizationView: <><path d="M12 3 5 5.5V11c0 4.5 2.8 8 7 10 4.2-2 7-5.5 7-10V5.5L12 3Z" /><path d="m9 11.5 2.2 2.2L15.2 9.5" /></>,
	userList: <>{ person }<path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M17 14.3c2.7.6 4.5 2.7 4.5 5.7" /></>,
	userAdd: <>{ person }<path d="M18 13v7M14.5 16.5h7" /></>,
	userUpdate: <>{ person }{ pencil }</>,
	userDelete: <>{ person }<path d="m15.5 14.5 5 5M20.5 14.5l-5 5" /></>,
	typeList: <><path d="M3 11V4a1 1 0 0 1 1-1h7l9.5 9.5a1.5 1.5 0 0 1 0 2L14.5 20.5a1.5 1.5 0 0 1-2 0L3 11Z" /><circle cx="7.5" cy="7.5" r="1" /></>,
	typeUpdate: <><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>,
	menu: <path d="M4 7h16M4 12h16M4 17h16" />,
	collapse: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16M16 9.5 13.5 12l2.5 2.5" /></>,
	expand: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16m4.5-10.5L16 12l-2.5 2.5" /></>,
	chevronDown: <path d="m7 10 5 5 5-5" />,
	profile: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="10" r="3" /><path d="M6.5 19c.8-2.5 2.9-4 5.5-4s4.7 1.5 5.5 4" /></>,
	logOut: <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 8l4 4-4 4M19 12H9" />
};

export default function Icon({ name, size = 20 })
{
	return (
		<svg className="icon" width={ size } height={ size } viewBox="0 0 24 24" fill="none"
			stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
			aria-hidden="true" focusable="false">{ icons[name] }</svg>
	);
}
