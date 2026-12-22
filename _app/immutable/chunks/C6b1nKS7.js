import{n as e}from"./XKyaHtl9.js";import{D as t,F as n,G as r,L as i,N as a,T as o,X as s,ct as c,d as l,dt as u,et as d,f,ft as p,gt as m,ht as h,it as g,k as _,n as v,nt as y,pt as b,r as x,rt as S,tt as C,u as w,w as T,yt as E}from"./DNsk9xoN.js";import{t as D}from"./DsjZvZQt.js";import{t as O}from"./BiKTjxmR.js";var k=i(`<iframe class="h-full w-full"></iframe>`),A=i(`<p> </p>`),j=i(`<p>Loading code...</p>`),M=i(`<div class="contents"><input class="peer hidden" type="radio"/> <label class="cursor-pointer border-b-2 border-slate-200 px-5 py-3 text-slate-500
        peer-checked:border-slate-600 peer-checked:font-bold peer-checked:text-slate-600"> </label> <div class="order-1 mt-6 hidden h-125 w-full overflow-scroll overflow-x-clip rounded-lg border-2 border-slate-400 peer-checked:block"><!></div></div>`),N=i(`<div class="flex w-full flex-wrap"></div> <br/>`,1);function P(e,i){p(i,!0);let v=g({}),b=g({});_(()=>{for(let[,e,t]of i.code)t!==``&&fetch(e).then(e=>e.text()).then(t=>v[e]=t).catch(t=>b[e]=t.message)});var x=N(),D=C(x);T(D,21,()=>i.code,o,(e,o,u)=>{var p=c(()=>E(r(o),3));let h=()=>r(p)[0],g=()=>r(p)[1],_=()=>r(p)[2];var x=M(),C=d(x);w(C),f(C,u===0);var T=S(C,2),D=y(T,!0),N=S(T,2),P=d(N),F=e=>{var t=k();s(()=>{l(t,`src`,g()),l(t,`title`,i.title)}),n(e,t)},I=e=>{var t=A(),r=y(t);s(()=>a(r,`Error loading file: ${b[g()]??``}`)),n(e,t)},L=e=>{O(e,{get code(){return v[g()]},get lang(){return _()}})},R=e=>{var t=j();n(e,t)};t(P,e=>{_()==``?e(F):b[g()]?e(I,1):v[g()]===void 0?e(R,-1):e(L,2)}),m(N),m(x),s(()=>{l(C,`name`,i.title),l(C,`id`,h()+i.title),l(T,`for`,h()+i.title),a(D,h())}),n(e,x)}),m(D),h(2),n(e,x),u()}var F=e({default:()=>B,metadata:()=>I,plugin_data:()=>L}),I={title:`SVG Animations`,date:`2026-12-21`,description:`How to create cool SVG animations using CSS/JS.`,tags:[`SVG`,`Animations`,`CSS`,`JS`]},L={toc:{headings:[{depth:2,id:`introduction-what-are-svgs`,text:`Introduction: What are SVGs`},{depth:2,id:`svg-elementsformat`,text:`SVG Elements/format`},{depth:2,id:`how-the-3d-rotating-hamburg-svg-was-created`,text:`How the 3d Rotating Hamburg SVG was created`},{depth:3,id:`3d-rotating-hamburg-svg`,text:`3d Rotating Hamburg SVG🔗`},{depth:2,id:`explaination-3d-rotating-hamburg-svg`,text:`Explaination: 3d Rotating Hamburg SVG`},{depth:2,id:`how-the-svg-circle-overlay-was-created`,text:`How the SVG Circle Overlay was created`},{depth:3,id:`svg-circle-overlay`,text:`SVG Circle Overlay🔗`},{depth:2,id:`explaination-svg-circle-overlay`,text:`Explaination: SVG Circle Overlay`}]}},R=new Set([`$$slots`,`$$events`,`$$legacy`]),z=i(`<h2 id="introduction-what-are-svgs"><a href="#introduction-what-are-svgs">Introduction: What are SVGs</a></h2><p>SVG stands for Scalable Vector Graphics; its file extension is “.svg” and is defined in XML format. SVG
graphics are scalable, and do not lose any quality if they are zoomed or resized. It is often used in web
development. Many programs like Adobe Illustrator, Inkscape, Affinity
Designer and CorelDRAW use it as their base file format, primary editing format, or core toolkit.</p><h2 id="svg-elementsformat"><a href="#svg-elementsformat">SVG Elements/format</a></h2><p>SVGs allow elements to be created using XML in order to define shapes.
They have opening/closing tags like <code>&lt;circle&gt; &lt;/circle&gt;</code>, and it can have key-value attributes like so <code>&lt;circle cx=&quot;50&quot; cy=&quot;50&quot; r=&quot;40&quot; stroke=&quot;green&quot; stroke-width=&quot;4&quot; fill=&quot;yellow&quot; /&gt;</code>.</p><p><strong><strong>Common elements</strong></strong>:</p><ul><li><strong><strong>Rectangles</strong></strong>: <code>&lt;rect width=&quot;200&quot; height=&quot;100&quot; x=&quot;10&quot; y=&quot;10&quot; rx=&quot;20&quot; ry=&quot;20&quot; /&gt;</code> The width and height specify the dimensions, while x and y specify the coordinates, and rx/ry is the radius of the rounded corners.</li> <li><strong><strong>Circles</strong></strong>: <code>&lt;circle r=&quot;45&quot; cx=&quot;50&quot; cy=&quot;50&quot; /&gt;</code> Where r is the radius, and the x and cy specify the circle's coordinates.</li> <li><strong><strong>Paths</strong></strong>: <code>&lt;path d=&quot;M150 10 L75 200 L225 200 Z&quot; /&gt;</code> where d is the set of commands defining the path.<ul><li>M = moveto (move from one point to another point), taking in 2 numbers x and y.</li> <li>L = lineto (create a line), taking in 2 numbers x and y.</li> <li>Z = closepath (close the path), it does not take any parameters.</li></ul></li></ul><p><strong><strong>Common attributes</strong></strong>:</p><ul><li>Fill: sets the color of the inside of an element</li> <li>Stroke: sets the color of the line drawn around an element</li> <li>stroke-width: sets the width of the line around an element</li></ul><p><strong><strong>Format</strong></strong> The root element must be a SVG element like:</p><!><h2 id="how-the-3d-rotating-hamburg-svg-was-created"><a href="#how-the-3d-rotating-hamburg-svg-was-created">How the 3d Rotating Hamburg SVG was created</a></h2><p>The SVG was used for the element structure, CSS animates the elements, and JavaScript activates the animation. Here is the demo.</p><h3 id="3d-rotating-hamburg-svg"><a href="https://codepen.io/editor/nickolasddiaz/pen/019ce499-f045-7182-927b-ffe8ca325704" rel="noopener noreferrer">3d Rotating Hamburg SVG</a>&#x1F517;</h3><!><h2 id="explaination-3d-rotating-hamburg-svg"><a href="#explaination-3d-rotating-hamburg-svg">Explaination: 3d Rotating Hamburg SVG</a></h2><p>First the path was created using Inkscape (fiddling with a large amount of numbers is unmanageable).
It was copied it four times using the <code>&lt;g&gt;</code> or group element, translating it in the y-axis 150 for each line.</p><!><p>Next CSS was used to dictate a final translation and rotation.
Each line was translated in pixels, and rotated in the XYZ.</p><!><p>Additional styling was used, including a fill and stroke color.
A filter creates a neon glow effect by blurring a graphic and layering the sharp original directly on top of the blurred halo.
The transition animates an element's transform properties (rotate, and translate) over 1.5 seconds to create an ease-in-out movement.</p><!><p>Lastly Javascript was used as the finishing touch.
The JavaScript dynamically fetches the SVG file, parses it, and appends it to an element called 'sidebarToggle'.
The <code>getResourceAsString</code> approach is the simplest way of doing it.
Having the SVG inline with the HTML is not ideal because it will bloat the HTML.
Embedding it with a <code>&lt;object&gt;</code> is even less ideal, as extra Javascript is needed to access the SVG within the <code>&lt;object&gt;</code>,
Accessing the SVG inside an <code>&lt;object&gt;</code> element can prove to be quite buggy, there were two separate bugs, relating specifically to Chrome and Firefox
which required even more code as a workaround, found <a href="https://github.com/flpolycyber/flpolycyber.github.io/blob/706a496afa34966aaef5bbec28674ea4ee1b6e16/JS/sidebar.js" rel="noopener noreferrer">here</a>.</p><p>After the SVG is parsed and inserted into the DOM, an event listener,
on click toggles the active class in the SVG,
If the SVG already has the class, it removes it; otherwise, it adds the class.</p><!><h2 id="how-the-svg-circle-overlay-was-created"><a href="#how-the-svg-circle-overlay-was-created">How the SVG Circle Overlay was created</a></h2><p>A similar technique was used to create the animation. Here is the demo.</p><h3 id="svg-circle-overlay"><a href="https://codepen.io/editor/nickolasddiaz/pen/019ce4a4-4cb5-75ae-a91f-beba44c0a934" rel="noopener noreferrer">SVG Circle Overlay</a>&#x1F517;</h3><!><h2 id="explaination-svg-circle-overlay"><a href="#explaination-svg-circle-overlay">Explaination: SVG Circle Overlay</a></h2><p>A mask element was used to show the circle overlay when hovering. 
An SVG <code>&lt;mask&gt;</code> controls which parts of an element are visible by using brightness or 
alpha values—white shows the element, black hides it, and grays create semi-transparent fades.
In this case a circle with radius 110 was white, and a black rectangle covered the entire canvas.
The areas with black show the icon while the white shows the SVG overlay and the circle will move
depending on the hovering mouse is. 
It creates the illusion that there is something underneath the logo.</p><!><p>There is also an animated neon green-to-cyan linear gradient on the logo.
It transitions from a bright mint green (hsl(140, 99%, 76%)) to a vibrant cyan (hsl(180, 100%, 50%)).
The linear gradient direction, starts at a diagonal (x1=&quot;0%&quot; y1=&quot;100%&quot; to x2=&quot;30%&quot; y2=&quot;0%&quot;).
It smoothly sweep back and forth, shifting x1 between 0% and 100%, and stretches x2 from 10% out to 300% over a 3-second infinite loop.</p><!><p>On the Javascript side, similar to the previous example it fetches the SVG, parses it and appends it to the parent element.
The goal of this animation is to move the circle to be where the mouse is hovering.
A mouse move event listener was attached to the SVG, which triggers a requestAnimationFrame calling updatePosition,
which calculates the coordinates from the mouse and translates them to the SVG's coordinate system and updates the circle's postion.
A mouseleave event listener is used when the mouse leaves the SVG as an extra move out of it's box, to prevent the circle from remaining visible.</p><!>`,1);function B(e,t){p(t,!0),b(Symbol.for(`mdsvex.plugin_data`),{current:L});let r=v(t,R);D(e,x(()=>I,{get plugin_data(){return L}},()=>r,{children:(e,t)=>{var r=z(),i=S(C(r),9);O(i,{code:`
<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="40" stroke="green" stroke-width="4" fill="yellow" />
</svg>`,lang:`html`});var a=S(i,4);P(a,{title:`3d Rotating Hamburg SVG`,code:[[`Preview`,`/blog/hamburg/index.html`,``],[`SVG`,`/blog/hamburg/retro_line.svg`,`html`],[`HTML`,`/blog/hamburg/index.html`,`html`],[`JS`,`/blog/hamburg/script.js`,`js`]]});var o=S(a,3);O(o,{code:`
<path id="hamburger-line" d="M132.59,97.08v-31.24s131.59,0,131.59,0v32.42s131.59,0,131.59,0v-32.42s131.59,0,131.59,0v31.24s131.59,0,131.59,0V31.89s-131.59,0-131.59,0V1s-131.59,0-131.59,0v32.42s-131.59,0-131.59,0V1s-131.59,0-131.59,0v35.48H1s0,60.6,0,60.6h131.59Z" />

<g transform="translate(0, 0)">
  <use id="line_1" href="#hamburger-line" />
</g>
<g transform="translate(0, 150)">
  <use id="line_2" href="#hamburger-line" />
</g>
<g transform="translate(0, 300)">
  <use id="line_3" href="#hamburger-line" />
</g>
<g transform="translate(0, 450)">
  <use id="line_4" href="#hamburger-line" />
</g>`,lang:`html`});var s=S(o,2);O(s,{code:`
:root.active #line_1,
svg.active #line_1 {
    transform: translateY(250px) rotate(-45deg) rotateY(-180deg) rotateZ(360deg);
}

:root.active #line_2,
svg.active #line_2 {
    transform: translateY(100px) rotate(45deg) rotateY(-180deg) rotateZ(180deg);
}

:root.active #line_3,
svg.active #line_3 {
    transform: translateY(-50px) rotate(-45deg) rotateY(180deg) rotateZ(180deg);
}

:root.active #line_4,
svg.active #line_4 {
    transform: translateY(-200px) rotate(45deg) rotateY(180deg) rotateZ(360deg);
}`,lang:`css`});var c=S(s,2);O(c,{code:`
<filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
  <feMerge>
    <feMergeNode in="coloredBlur" />
    <feMergeNode in="SourceGraphic" />
  </feMerge>
</filter>
use {
    transform-box: fill-box;
    transform-origin: center center;
    fill: hsl(183, 100%, 50%);
    stroke: hsl(183, 100%, 50%);
    stroke-width: 8;
    stroke-linecap: round;
    filter: url(#neon-glow);
    transition: transform 1.5s cubic-bezier(0.4, 0.6, 0.6, 0.4);
}`,lang:`css`});var l=S(c,3);O(l,{code:`
async function getResourceAsString(url) {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(\`HTTP error! status: \${response.status}\`);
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
});`,lang:`js`});var u=S(l,4);P(u,{title:`SVG Circle Overlay`,code:[[`Preview`,`/blog/circle/index.html`,``],[`SVG`,`/blog/circle/logo-example.svg`,`html`],[`HTML`,`/blog/circle/index.html`,`html`],[`JS`,`/blog/circle/script.js`,`js`]]});var d=S(u,3);O(d,{code:`
<mask id="circleMask" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="320" height="320">
  <rect x="0" y="0" width="320" height="320" fill="black" />
  <circle id="circleclip" fill="white" cx="8000" cy="8000" r="110"></circle>
</mask>

<style type="text/css">
  .st0 {
    fill: url(#cyberGradient);
  }
</style>

<g>
  <!-- SVG icon here -->
</g>

<g mask="url(#circleMask)">
  <rect x="0" y="0" width="320" height="320" fill="hsl(160, 100%, 75%)" />
	<!-- SVG overlay here -->
</g>
`,lang:`html`});var f=S(d,2);O(f,{code:`
<linearGradient id="cyberGradient" x1="0%" y1="100%" x2="30%" y2="0%">
  <stop offset="0%" stop-color="hsl(140, 99%, 76%)" />
  <stop offset="100%" stop-color="hsl(180, 100%, 50%)" />
  <animate attributeName="x1" values="0%;100%;0%" dur="3s" repeatCount="indefinite" />
  <animate attributeName="x2" values="10%;300%;10%" dur="3s" repeatCount="indefinite" />
</linearGradient>
`,lang:`html`});var p=S(f,2);O(p,{code:`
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
`,lang:`js`}),n(e,r)},$$slots:{default:!0}})),u()}export{B as n,F as t};