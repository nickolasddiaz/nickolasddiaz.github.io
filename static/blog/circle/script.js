async function getResourceAsString(url) {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`);
	}
	return await response.text();
}

getResourceAsString('./logo.svg').
then(svgString => {
	const sidebar_logo_parent = document.getElementById('sidebar_logo');
	const parser = new DOMParser();
	const doc = parser.parseFromString(svgString, 'image/svg+xml');
	const svgElement = doc.documentElement;
	sidebar_logo_parent.appendChild(svgElement);

	const clipCircle = svgElement.getElementById('circleclip');
	let ticket;
	let mouseX = 0;
	let mouseY = 0;

	const updatePosition = () => {
		const rect = sidebar_logo_parent.getBoundingClientRect();
		const viewBox = svgElement.viewBox.baseVal;

		const scaleX = viewBox.width / rect.width;
		const scaleY = viewBox.height / rect.height;

		const x = (mouseX - rect.left) * scaleX;
		const y = (mouseY - rect.top) * scaleY;

		clipCircle.setAttribute('cx', x);
		clipCircle.setAttribute('cy', y);

		ticket = null;
	};

	svgElement.addEventListener('mousemove', (e) => {
		mouseX = e.clientX;
		mouseY = e.clientY;

		if (!ticket) {
			ticket = requestAnimationFrame(updatePosition);
		}
	});

	svgElement.addEventListener('mouseleave', () => {
		clipCircle.setAttribute('cx', 8000);
		clipCircle.setAttribute('cy', 8000);
	});


});