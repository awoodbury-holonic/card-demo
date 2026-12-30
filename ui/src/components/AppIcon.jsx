// The CardDemo application mark; public/carddemo.svg is the same drawing.
export default function AppIcon({ size = 32 })
{
	return (
		<svg width={ size } height={ size } viewBox="0 0 32 32" aria-hidden="true" focusable="false">
			<rect width="32" height="32" rx="8" fill="#2f80ed" />
			<rect x="9" y="7" width="18" height="12" rx="2.5" fill="#a9d0ff" />
			<rect x="5" y="12" width="19" height="13" rx="2.5" fill="#ffffff" />
			<rect x="5" y="15" width="19" height="3" fill="#13233f" />
			<rect x="8" y="20.5" width="6" height="2" rx="1" fill="#2f80ed" />
		</svg>
	);
}
