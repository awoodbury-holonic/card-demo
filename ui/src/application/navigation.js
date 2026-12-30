// The one description of the application's pages: which context each belongs
// to, its label and its icon. The navbar, the breadcrumbs and the document
// title all read it. A page's key is its path plus its operation, if any.
export const navigationGroups = [
	{ id: "accounts", label: "Accounts", pages: [
		{ key: "/accounts/list", label: "Account list", icon: "accountList" },
		{ key: "/accounts", label: "Account view", icon: "accountView" },
		{ key: "/accounts/update", label: "Account update", icon: "accountUpdate" }
	] },
	{ id: "credit-cards", label: "Credit cards", pages: [
		{ key: "/cards", label: "Credit card list", icon: "cardList" },
		{ key: "/cards?operation=view", label: "Credit card view", icon: "cardView" },
		{ key: "/cards?operation=update", label: "Credit card update", icon: "cardUpdate" }
	] },
	{ id: "transactions", label: "Transactions", pages: [
		{ key: "/transactions", label: "Transaction list", icon: "transactionList" },
		{ key: "/transactions?operation=view", label: "Transaction view", icon: "transactionView" },
		{ key: "/transactions/new", label: "Transaction add", icon: "transactionAdd" },
		{ key: "/reports/new", label: "Transaction reports", icon: "transactionReport" }
	] },
	{ id: "payments", label: "Payments", pages: [
		{ key: "/payments", label: "Bill payment", icon: "billPayment" }
	] },
	{ id: "authorizations", label: "Authorizations", pages: [
		{ key: "/authorizations/pending", label: "Pending authorizations", icon: "authorizationList" },
		// Needs an authorization chosen from the list, so it is not in the navbar.
		{ key: "/authorizations/pending?operation=view", label: "Authorization details",
			icon: "authorizationView", parent: "/authorizations/pending" }
	] },
	{ id: "users", label: "Users", administratorOnly: true, pages: [
		{ key: "/admin/users", label: "User list", icon: "userList" },
		{ key: "/admin/users/new", label: "Add user", icon: "userAdd" },
		{ key: "/admin/users?operation=update", label: "Update user", icon: "userUpdate" },
		{ key: "/admin/users?operation=delete", label: "Delete user", icon: "userDelete" }
	] },
	{ id: "transaction-types", label: "Transaction types", administratorOnly: true, pages: [
		{ key: "/admin/transaction-types", label: "Transaction type list", icon: "typeList" },
		{ key: "/admin/transaction-types?operation=maintain", label: "Maintain transaction type", icon: "typeUpdate" }
	] }
];

export function groupsForRole(role)
{
	return navigationGroups.filter(group => !group.administratorOnly || role === "A");
}

export function homePath(role)
{
	return role === "A" ? "/admin/users" : "/accounts/list";
}

// The trail from a page's context to the page itself.
export function breadcrumbsFor(pageKey)
{
	for (const group of navigationGroups)
	{
		const page = group.pages.find(candidate => candidate.key === pageKey);
		if (!page) continue;
		const parent = group.pages.find(candidate => candidate.key === page.parent);
		return [{ label: group.label, href: group.pages[0].key },
			...(parent ? [{ label: parent.label, href: parent.key }] : []),
			{ label: page.label, icon: page.icon }];
	}
	return [];
}
