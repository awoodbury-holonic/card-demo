import Icon from "./Icon.jsx";

export default function Breadcrumbs({ items })
{
	if (items.length === 0) return null;
	return (
		<nav className="breadcrumbs" aria-label="Breadcrumbs">
			<ol>
				{items.map((item, index) => (
					<li key={ index }>
						{item.href
							? <a href={ item.href }>{ item.label }</a>
							: <span className="breadcrumbs-current" aria-current="page">
								<Icon name={ item.icon } size={ 17 } />
								<span>{ item.label }</span>
							</span>}
					</li>
				))}
			</ol>
		</nav>
	);
}
