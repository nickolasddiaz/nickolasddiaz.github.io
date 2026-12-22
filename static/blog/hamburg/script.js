async function getResourceAsString(url) {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`);
	}
	return await response.text();
}


getResourceAsString('./retro_line.svg').
then(svgString => {
	const toggle = document.getElementById('sidebarToggle');

	const parser = new DOMParser();
	const doc = parser.parseFromString(svgString, 'image/svg+xml');
	const svgElement = doc.documentElement;
	toggle.appendChild(svgElement);

	toggle.addEventListener('click', () => {
		svgElement.classList.toggle('active');
	});
});