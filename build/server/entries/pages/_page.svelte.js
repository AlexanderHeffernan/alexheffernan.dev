import { c as stringify, h as escape_html, i as ensure_array_like, n as attr_style, o as props_id, p as attr, r as derived, t as attr_class } from "../../chunks/server2.js";
import { t as Seo } from "../../chunks/Seo.js";
import { r as Icon } from "../../chunks/state.js";
import { t as getTheme } from "../../chunks/theme.js";
import { t as formatDate } from "../../chunks/reveal.js";
// src/lib/CableCar.svelte
function CableCar($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const rails = [
			.35,
			.392,
			.406,
			.46
		];
		const posts = [
			148,
			163,
			181,
			203,
			230,
			263,
			304,
			356,
			423,
			511,
			631,
			804,
			1050
		];
		function fence($$renderer, slope) {
			$$renderer.push(`<g transform="translate(175 430)" fill="url(#posts)" class="svelte-1ctoftu"><!--[-->`);
			const each_array = ensure_array_like(posts);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let x = each_array[$$index];
				$$renderer.push(`<path${attr("d", `M${stringify(x * .992)} ${stringify(x * (slope - .094))}h${stringify(x * .016)}v${stringify(x * .1)}h${stringify(-x * .016)}z`)} class="svelte-1ctoftu"></path>`);
			}
			$$renderer.push(`<!--]--><!--[-->`);
			const each_array_1 = ensure_array_like([
				slope - .09,
				slope - .049,
				slope - .008
			]);
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let m = each_array_1[$$index_1];
				$$renderer.push(`<path fill="#aa6662"${attr("d", `M145 ${stringify(145 * m)}L840 ${stringify(840 * m)}v10L145 ${stringify(145 * m + 1.7)}Z`)} class="svelte-1ctoftu"></path><path fill="var(--bridge,#ffca90)"${attr("d", `M145 ${stringify(145 * m)}L840 ${stringify(840 * m)}v5L145 ${stringify(145 * m + .86)}Z`)} class="svelte-1ctoftu"></path>`);
			}
			$$renderer.push(`<!--]--></g>`);
		}
		$$renderer.push(`<defs class="svelte-1ctoftu"><linearGradient id="posts" class="svelte-1ctoftu"><stop stop-color="#84465a" class="svelte-1ctoftu"></stop><stop offset=".4" stop-color="var(--bridge,#ffce9a)" class="svelte-1ctoftu"></stop><stop offset="1" stop-color="#ce7f67" class="svelte-1ctoftu"></stop></linearGradient><linearGradient id="coach" x2="0" y2="1" class="svelte-1ctoftu"><stop stop-color="#ff6941" class="svelte-1ctoftu"></stop><stop offset=".55" stop-color="#cc1832" class="svelte-1ctoftu"></stop><stop offset="1" stop-color="#620f32" class="svelte-1ctoftu"></stop></linearGradient><linearGradient id="enamel" x2=".3" y2="1" class="svelte-1ctoftu"><stop stop-color="#ff6540" class="svelte-1ctoftu"></stop><stop offset=".38" stop-color="#ee2833" class="svelte-1ctoftu"></stop><stop offset="1" stop-color="#940e34" class="svelte-1ctoftu"></stop></linearGradient><linearGradient id="cab" x2=".25" y2="1" class="svelte-1ctoftu"><stop stop-color="#402042" class="svelte-1ctoftu"></stop><stop offset=".5" stop-color="#a8454f" class="svelte-1ctoftu"></stop><stop offset="1" stop-color="#ffac59" class="svelte-1ctoftu"></stop></linearGradient><linearGradient id="roof" x2="1" y2=".15" class="svelte-1ctoftu"><stop stop-color="#ffe4ac" class="svelte-1ctoftu"></stop><stop offset=".6" stop-color="#f4835c" class="svelte-1ctoftu"></stop><stop offset="1" stop-color="#aa2844" class="svelte-1ctoftu"></stop></linearGradient><radialGradient id="lamp" class="svelte-1ctoftu"><stop stop-color="#fff" class="svelte-1ctoftu"></stop><stop offset=".23" stop-color="#fff9ad" class="svelte-1ctoftu"></stop><stop offset="1" stop-color="#ff7c28" stop-opacity="0" class="svelte-1ctoftu"></stop></radialGradient><g id="rider" class="svelte-1ctoftu"><path d="M-13 24l1-10q1-5 9-6V4q-4-2-4-8c0-9 13-10 14-1l-1 2 2 3-2 1-1 4H2v3q9 1 10 8l2 8Z" class="svelte-1ctoftu"></path><path fill="none" stroke="#ffae66" stroke-width=".8" d="M-7-5q3-8 11-5M-11 13l7-4" class="svelte-1ctoftu"></path></g><g id="bun" class="svelte-1ctoftu"><use href="#rider" class="svelte-1ctoftu"></use><circle cx="-5" cy="-10" r="4" class="svelte-1ctoftu"></circle><path d="M-5-7Q-6 4-12 11L0 9Z" class="svelte-1ctoftu"></path></g><clipPath id="windscreen" class="svelte-1ctoftu"><path d="M608 476l48-4 2 64-49 6zm58-5 51-5 3 62-52 7z" class="svelte-1ctoftu"></path></clipPath></defs><g transform="translate(175 430)" class="svelte-1ctoftu"><path fill="#453049" d="M145 42L840 243V530L145 91Z" class="svelte-1ctoftu"></path><path fill="#110e22" d="M145 48L840 278V417L145 72Z" class="svelte-1ctoftu"></path><!--[-->`);
		const each_array_2 = ensure_array_like(Array(33));
		for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
			each_array_2[i];
			const d = 150 * 1.055 ** i;
			$$renderer.push(`<path fill="#583349"${attr("d", `M${stringify(d * .9)} ${stringify(d * .443)}l${stringify(d * .25)} ${stringify(-d * .059)}v${stringify(d * .013)}l${stringify(-d * .25)} ${stringify(d * .063)}z`)} class="svelte-1ctoftu"></path>`);
		}
		$$renderer.push(`<!--]--><!--[-->`);
		const each_array_3 = ensure_array_like(rails);
		for (let i = 0, $$length = each_array_3.length; i < $$length; i++) {
			let slope = each_array_3[i];
			$$renderer.push(`<path${attr("fill", i === 0 || i === 3 ? "var(--glint,#dc8967)" : "var(--ridge,#965064)")}${attr("d", `M145 ${stringify(145 * slope)}L840 ${stringify(840 * slope)}v6L145 ${stringify(145 * slope + 1)}Z`)} class="svelte-1ctoftu"></path>`);
		}
		$$renderer.push(`<!--]--></g>`);
		fence($$renderer, .29);
		$$renderer.push(`<!----><g class="car svelte-1ctoftu"><path fill="#130d20" d="M405 519l295 32 26 68-121 20-200-98z" class="svelte-1ctoftu"></path><path fill="#09091a" d="M399 536l217 106 135-22-246-78z" opacity=".8" class="svelte-1ctoftu"></path><path fill="#841033" d="M403 448l208 17v154l-208-85z" class="svelte-1ctoftu"></path><path fill="url(#roof)" d="M399 444l82-7 243 10-115 24-210-11z" class="svelte-1ctoftu"></path><path fill="var(--silver,#ffd48b)" d="M405 444l75-9 204 8 34 5-229-6-83 8z" class="svelte-1ctoftu"></path><path fill="#b82a39" d="M414 447l68-7 199 6-80 11z" class="svelte-1ctoftu"></path><path fill="#741933" d="M470 445l38-3 130 5-39 6z" class="svelte-1ctoftu"></path><path fill="#e85c45" d="M470 443l38-3 130 5-39 5z" class="svelte-1ctoftu"></path><path stroke="var(--glint,#ffb476)" d="M479 443l120 5" class="svelte-1ctoftu"></path><path fill="var(--silver,#ffda99)" d="M407 447l187 10v11l-187-10z" class="svelte-1ctoftu"></path><path fill="#2b1830" d="M402 459l204 11v79l-204-52z" class="svelte-1ctoftu"></path><!--[-->`);
		const each_array_4 = ensure_array_like(Array(9));
		for (let i = 0, $$length = each_array_4.length; i < $$length; i++) {
			each_array_4[i];
			const x = i * 14 + i * i * .85;
			const w = 11 + i * 1.63;
			const pane = `M0 0l${w} ${w * .055}v${34 + x * .19 + w * .19}L0 ${34 + x * .19}z`;
			$$renderer.push(`<g${attr("transform", `translate(${stringify(405 + x)} ${stringify(462 + x * .057)})`)} class="svelte-1ctoftu"><clipPath${attr("id", `pane-${stringify(i)}`)} class="svelte-1ctoftu"><path${attr("d", pane)} class="svelte-1ctoftu"></path></clipPath><g${attr("clip-path", `url(#pane-${stringify(i)})`)} class="svelte-1ctoftu"><path fill="url(#cab)"${attr("d", pane)} class="svelte-1ctoftu"></path><path fill="#fff2ac"${attr("d", `M0 4l${stringify(w)} 1v2L0 6z`)} class="svelte-1ctoftu"></path><path fill="#451c36" d="M0 9H30v2H0zm3 0h1v57H3z" class="svelte-1ctoftu"></path>`);
			if ([
				1,
				2,
				4,
				7,
				8
			].includes(i)) $$renderer.push(`<!--[0--><use${attr("href", i === 2 || i === 7 ? "#bun" : "#rider")}${attr("transform", `translate(${stringify(w * .54)} ${stringify(26 + x * .116 + i % 3 * 2)}) scale(${stringify(i % 2 ? -1 : 1)} 1) scale(${stringify(.51 + i * .061)})`)} fill="#341b34" class="svelte-1ctoftu"></use>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--><path fill="#ffdd9a" opacity=".32"${attr("d", `M-3 8h${stringify(w + 4)}L-3 48zm5 46L30 10v8z`)} class="svelte-1ctoftu"></path></g><path stroke="#ff7756"${attr("d", `M-2 0v${stringify(35 + x * .19)}`)} class="svelte-1ctoftu"></path></g>`);
		}
		$$renderer.push(`<!--]--><path fill="#e72f36" d="M403 498l206 51v63l-206-80z" class="svelte-1ctoftu"></path><path fill="url(#coach)" d="M403 505l196 53v49l-196-77z" class="svelte-1ctoftu"></path><path fill="#591132" opacity=".65" d="M405 520l188 57v26l-188-74z" class="svelte-1ctoftu"></path><path stroke="#f55040" fill="none" d="M410 506v21l48 17v-24zm65 19v26l31 11v-29zm46 13v30l36 14v-34zm51 14v36l18 7v-38z" class="svelte-1ctoftu"></path><path fill="#ff9258" d="M403 499l203 50v3l-203-51zM407 529l195 76v3l-195-77z" class="svelte-1ctoftu"></path><path fill="#4a1732" d="M467 463h2v90l-2-1zm44 2h2v105l-2-1zm54 3h2v123l-2-1z" class="svelte-1ctoftu"></path><path fill="url(#enamel)" stroke="#fa6044" stroke-width="2" d="M596 469q1-12 12-14l106-9q12-1 14 12l6 132q0 9-11 11l-115 18q-10 1-10-10z" class="svelte-1ctoftu"></path><path fill="#361629" d="M603 478q0-6 6-7l106-10q7 0 7 6l3 66-120 14z" class="svelte-1ctoftu"></path><path fill="url(#cab)" d="M608 476l48-4 2 64-49 6zm58-5 51-5 3 62-52 7z" class="svelte-1ctoftu"></path><path fill="#ffcd83" d="M610 479l45-4v5l-45 6zm58-5 48-5v5l-48 5z" class="svelte-1ctoftu"></path><path fill="#ffcd91" opacity=".45" d="M610 516l36-34 8-1-44 48zm59-5 34-35 11-1-45 49z" class="svelte-1ctoftu"></path><g clip-path="url(#windscreen)" fill="#34182f" class="svelte-1ctoftu"><use href="#bun" transform="translate(639 518) scale(-.9 .9)" class="svelte-1ctoftu"></use><use href="#rider" transform="translate(690 510) scale(.99)" class="svelte-1ctoftu"></use><path d="M606 538l117-12v35H606z" class="svelte-1ctoftu"></path><path stroke="#ffc276" opacity=".55" d="M607 538l117-12" class="svelte-1ctoftu"></path></g><path fill="none" stroke="#25142e" stroke-width="2" d="M605 495l116-11M615 541l7-23m-2-10 5 21M711 529l2-24m-4-9 6 20" class="svelte-1ctoftu"></path><path fill="none" stroke="#ff7750" stroke-width="2" d="M602 547l124-14 1 59-123 20z" class="svelte-1ctoftu"></path><path fill="#86142d" d="M607 588q54-23 118-35v37l-118 19z" opacity=".45" class="svelte-1ctoftu"></path><path fill="none" stroke="var(--silver,#ffc374)" d="M602 466q2-8 10-8l97-9M602 548l122-14" class="svelte-1ctoftu"></path><circle cx="663" cy="552" r="8" fill="#571731" class="svelte-1ctoftu"></circle><circle cx="663" cy="552" r="18" fill="url(#lamp)" class="svelte-1ctoftu"></circle><path fill="#191129" d="M598 622l133-22v12l-129 24z" class="svelte-1ctoftu"></path><!--[-->`);
		const each_array_5 = ensure_array_like([617, 710]);
		for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
			let x = each_array_5[$$index_5];
			$$renderer.push(`<circle${attr("cx", x)}${attr("cy", x === 617 ? 626 : 610)} r="12" fill="url(#lamp)" class="svelte-1ctoftu"></circle>`);
		}
		$$renderer.push(`<!--]--></g>`);
		fence($$renderer, .59);
		$$renderer.push(`<!---->`);
	});
}
// src/lib/Skyline.svelte
function Skyline($$renderer) {
	$$renderer.push(`<defs><linearGradient id="curtain-wall" x2=".2" y2="1"><stop stop-color="var(--glint,#ffad81)"></stop><stop offset=".21" stop-color="var(--cloud,#ba606e)"></stop><stop offset=".52" stop-color="#553867"></stop><stop offset="1" stop-color="#241937"></stop></linearGradient><linearGradient id="city-shade" x2="0" y2="1"><stop stop-color="#171332" stop-opacity="0"></stop><stop offset="1" stop-color="#17132e"></stop></linearGradient><pattern id="mullions" patternUnits="userSpaceOnUse" width="5" height="5"><path d="M.6 0v5M0 1h5" stroke="#261b42" stroke-width="1.25"></path></pattern><pattern id="ribbons" patternUnits="userSpaceOnUse" width="40" height="24"><path stroke="#37274b" stroke-width="2.6" d="M0 2H40M0 8H40M0 14H40M0 20H40"></path><path stroke="#ffca87" stroke-width="1.6" d="M3 2h7m1 0h3m14 6h5M18 14h4m1 0h12M5 20h4"></path><path stroke="#251c40" stroke-width="1.2" d="M1 0v24M20 0v24"></path></pattern><pattern id="quayside" patternUnits="userSpaceOnUse" width="83" height="36"><path fill="#573358" d="M0 36V12h13v-2h22v6h9V6h10v4h12v9h17v17z"></path><path fill="var(--rim,#d87d74)" d="M0 12h13v1H0zm15-2h20v1H15zm29-4h10v1H44zm10 4h12v5H54zm12 9h17v1H66z"></path><path stroke="#342344" stroke-width="2" stroke-dasharray="4 1" d="M1 16h32M1 20h32m3 0h7m2-9h8m-8 4h8m3 4h9m2 4h16M0 26h83"></path><path stroke="#ffc77d" stroke-width="1.5" d="M1 16h4m1 0h4m10 4h8m18-5h4m18 8h3m1 0h4"></path></pattern></defs><path fill="#472b51" d="M0 443L236 429L391 437L469 446L591 433L757 411L1000 440V538H0Z"></path><rect x="130" y="432" width="666" height="36" fill="url(#quayside)"></rect><path fill="var(--rim,#e28a73)" d="M208 435l13-7h41l10 7-43-4zm182 9 11-6h35l7 5-39-2zm115 1 13-6h46l10 5-54-2z"></path><!--[-->`);
	const each_array = ensure_array_like([
		[
			156,
			396,
			40
		],
		[
			212,
			423,
			24
		],
		[
			247,
			404,
			36
		],
		[
			292,
			427,
			32
		],
		[
			385,
			415,
			25
		],
		[
			422,
			448,
			42
		],
		[
			492,
			432,
			31
		],
		[
			551,
			422,
			42
		],
		[
			608,
			405,
			25
		],
		[
			660,
			426,
			46
		],
		[
			769,
			408,
			27
		],
		[
			823,
			396,
			42
		]
	]);
	for (let i = 0, $$length = each_array.length; i < $$length; i++) {
		let [x, y, w] = each_array[i];
		$$renderer.push(`<g${attr("transform", `translate(${stringify(x)} ${stringify(y)}) scale(${stringify(x < 480 ? 1 : -1)} 1)`)}><path fill="#261c3c" d="M-10 4 0 0V108H-10Z"></path><path${attr("fill", i % 3 ? "#815072" : "url(#curtain-wall)")}${attr("d", `M0 0h${stringify(w)}v108H0z`)}></path><rect x="1" y="3"${attr("width", w - 2)} height="102"${attr("fill", i % 3 ? "url(#ribbons)" : "url(#mullions)")}></rect><path fill="var(--glint,#f7a279)"${attr("d", `M-10 4 0 0h${stringify(w)}l-7 2H0z`)}></path>`);
		if (i % 3 === 0) $$renderer.push(`<!--[0--><path fill="#39244a" d="M2 0v-7h12v7zm14 0v-4h8v4z"></path><path fill="var(--rim,#e38774)" d="M11-7h3v7h-3zm10 3h3v4h-3z"></path>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></g>`);
	}
	$$renderer.push(`<!--]--><g transform="translate(316 361)"><path fill="#1c1837" d="M0 145V29l8-4V12l14-7h23l12 7v13l8 5v115z"></path><path fill="#473058" d="M14 12l10-9h17l11 9z"></path><path fill="var(--glint,#ffaf7b)" d="M24 3h17l11 9h-3L40 5H24zM8 12l13-4h24l12 4-12-2H21z"></path><path stroke="#382446" stroke-width="1.6" d="M33 3v-18m-5 18v-7"></path><circle cx="33" cy="-15" r="1.35" fill="#ff7856"></circle><path fill="url(#curtain-wall)" d="M19 13h26v114H19z"></path><path fill="url(#mullions)" d="M20 12h25v115H20z"></path><path fill="#ffce88" d="M21 18h8v2h-8zm10 0h3v2h-3zm5 0h8v2h-8zm-15 25h3v2h-3zm10-5h8v2h-8zm5 20h3v2h-3zm-10 5h8v2h-8zm15 10h3v2h-3z"></path><path fill="#533461" d="M9 13l9-2v104l-9 4zM46 11l10 3v101l-10-1z"></path><path fill="url(#ribbons)" d="M9 14h8v96H9zm38 0h9v96h-9z"></path><path fill="#2b1d41" d="M0 29l11-4v96H0zm52-4 13 5v94H52z"></path><path fill="var(--rim,#db7867)" d="M44 10l3 1v96h-3zm8 15 13 5v2l-10-3v76h-3zM0 29l11-4v2L0 31z"></path><path fill="var(--silver,#ffcd8d)" d="M18 11h1v52h-1zm27 0h1v77h-1zM12 23h40v1H12zm51 8 2 1v55h-2z"></path><path stroke="#a26974" stroke-dasharray="2 4" stroke-width="3" d="M6 34v61m53-61v52"></path><path fill="#231836" d="M-8 70l15-5h9v60H-8zm56-17h12l12 5v72H48z"></path><path fill="url(#ribbons)" d="M49 55h10v66H49zM7 67h8v54H7z"></path></g><g transform="translate(685 377)"><path fill="#241939" d="M0 18 42 4 66 15v110H0z"></path><path fill="#463055" d="M7 16V8l28-8v11z"></path><path fill="var(--rim,#ff986a)" d="M7 8 35 0v2L7 10z"></path><g transform="translate(0 18) skewY(-18.435)"><path fill="url(#curtain-wall)" d="M0 0h42v110H0z"></path><path fill="#271d47" opacity=".65" d="M0 31l10 3v10l6 2v-5l9 4v-9l6 1v-8l11 3v76H0z"></path><path fill="url(#mullions)" d="M0 0h41v108H0z"></path><path fill="var(--silver,#ffcc91)" d="M0 0h42v2H0zm2 4h1v67H2zm38-3h2v84h-2z"></path><path stroke="#ffbf76" stroke-width="2" d="M6 19h3m2 0h8m7 10h4m1 0h3M6 44h8m7 10h3m2 0h8M11 69h3"></path></g><path stroke="#50365c" stroke-width="2" d="M46 10v90m5-88v88m5-86v86m5-84v84"></path><path fill="var(--rim,#ed9579)" d="M42 4l24 11v2L42 6z"></path></g><path fill="url(#city-shade)" d="M115 411h785v88H115z"></path><path fill="#251c3c" d="M213 487v-23h28v-9h45v-14h23v53zm179 11v-44h31v11h53v34zm232-13v-43h44v-9h24v50zm91-4v-28h42v-11h27v42z"></path><path fill="url(#ribbons)" opacity=".7" d="M244 458h39v24h-39zm152 0h24v30h-24zm232-12h38v30h-38zm91 10h36v18h-36z"></path>`);
}
// src/lib/Kelburn.svelte
function Kelburn($$renderer) {
	$$renderer.push(`<defs><g id="bush"><path d="M-46 8l5-8-3-1 8-4-2-5 9-2 1-7 5 1 6-9 8 2 3-6 8 1 3-4 5 5 5-2 5 6 8-1 1 6 8 1 4 9 6 4-5 18-12 12-62 2z"></path><path fill="#fc8976" opacity=".35" d="M-41 1l5-4 2-6 10-3 3-6 9-3-4 6-7 4-1 4-7 1zm30-24 9-6 5 1 6-2 6 4-8-1-5 4-4-2zm-5 22 4-9 7-1-4 5zm32-13 5-5 7 2-4 3z"></path></g><g id="frond"><path d="M0 0Q72-66 144 16Q72-60 0 5Z"></path><!--[-->`);
	const each_array = ensure_array_like(Array(28));
	for (let i = 0, $$length = each_array.length; i < $$length; i++) {
		each_array[i];
		const t = i / 28;
		$$renderer.push(`<path${attr("transform", `translate(${stringify(144 * t)} ${stringify(148 * t * t - 132 * t + 1.5)}) rotate(${stringify(Math.atan((296 * t - 132) / 144) * 180 / Math.PI)}) scale(${stringify(.46 + Math.sin(t * 3.9) * .43)})`)} d="M-2 1Q0-11 16-23L3 0Q15 11 19 32Q5 18-2 1"></path>`);
	}
	$$renderer.push(`<!--]--></g><g id="fern"><path d="M-9 227Q24 109-4-2H4Q37 117 12 227Z"></path><!--[-->`);
	const each_array_1 = ensure_array_like([-1, 1]);
	for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
		let side = each_array_1[$$index_2];
		$$renderer.push(`<!--[-->`);
		const each_array_2 = ensure_array_like([
			-53,
			-23,
			4,
			29,
			58
		]);
		for (let $$index_1 = 0, $$length = each_array_2.length; $$index_1 < $$length; $$index_1++) {
			let angle = each_array_2[$$index_1];
			$$renderer.push(`<use href="#frond"${attr("transform", `scale(${stringify(side)} 1) rotate(${stringify(angle + side * 4)}) scale(${stringify(1 - Math.abs(angle) * .006)})`)}></use>`);
		}
		$$renderer.push(`<!--]-->`);
	}
	$$renderer.push(`<!--]--></g></defs>`);
	Skyline($$renderer, {});
	$$renderer.push(`<!----><path fill="#201837" d="M0 526l177-54 166 47 82-32 170-4 190-9 215-42v368H0z"></path><!--[-->`);
	const each_array_3 = ensure_array_like(Array(23));
	for (let i = 0, $$length = each_array_3.length; i < $$length; i++) {
		each_array_3[i];
		$$renderer.push(`<use href="#bush"${attr("x", 104 + i * 38)}${attr("y", 507 + i * 29 % 24)}${attr("fill", i % 2 ? "#43254d" : "#37234a")}></use>`);
	}
	$$renderer.push(`<!--]--><ellipse cx="714" cy="531" rx="194" ry="33" fill="#996059"></ellipse><ellipse cx="714" cy="532" rx="178" ry="28" stroke="var(--glint,#e3916c)" fill="var(--shadow,#624253)"></ellipse><path stroke="#ba7665" fill="none" d="M636 505l53 56m10-56 59 53m-4-50 61 45m-13-45 50 38"></path><!--[-->`);
	const each_array_4 = ensure_array_like(Array(21));
	for (let i = 0, $$length = each_array_4.length; i < $$length; i++) {
		each_array_4[i];
		$$renderer.push(`<use href="#bush"${attr("x", 121 + i * 43)}${attr("y", 565 + i * 13 % 27)} fill="#211a3c"></use>`);
	}
	$$renderer.push(`<!--]--><use href="#fern" transform="translate(874 425) rotate(-6) scale(1.02)" fill="#100d28"></use>`);
	CableCar($$renderer, {});
	$$renderer.push(`<!----><use href="#bush" transform="translate(292 472) scale(1.28)" fill="#25193a"></use><use href="#bush" transform="translate(322 490) scale(.87 1.2)" fill="#1a1535"></use><use href="#bush" transform="translate(310 525) scale(1.3 1.1)" fill="#161432"></use><g><!--[-->`);
	const each_array_5 = ensure_array_like(Array(42));
	for (let i = 0, $$length = each_array_5.length; i < $$length; i++) {
		each_array_5[i];
		$$renderer.push(`<use href="#bush"${attr("transform", `translate(${stringify(65 + i * 23)} ${stringify(442 + i * 12.5 + i * i % 23)}) rotate(${stringify(i * 29 % 86 - 43)}) scale(${stringify(.6 + i * 17 % 11 * .07)})`)}${attr("fill", i % 2 ? "#161331" : "#211632")}></use>`);
	}
	$$renderer.push(`<!--]--></g><path fill="#0a0c21" d="M0 460q200 45 380 135t620 313v40H0z"></path><use href="#fern" transform="translate(259 526) rotate(9) scale(.78)" fill="#110e26"></use><use href="#fern" transform="translate(219 566) rotate(-12) scale(.71)" fill="#080b20"></use><use href="#fern" transform="translate(435 704) rotate(-13) scale(.8)" fill="#080b20"></use><use href="#fern" transform="translate(908 661) rotate(-8) scale(.89)" fill="#090921"></use><!--[-->`);
	const each_array_6 = ensure_array_like([
		238,
		353,
		505,
		589
	]);
	for (let $$index_7 = 0, $$length = each_array_6.length; $$index_7 < $$length; $$index_7++) {
		let x = each_array_6[$$index_7];
		$$renderer.push(`<g${attr("transform", `translate(${stringify(x)} ${stringify(500 + x * .46)}) rotate(-11) scale(.81)`)}><!--[-->`);
		const each_array_7 = ensure_array_like(Array(13));
		for (let i = 0, $$length = each_array_7.length; i < $$length; i++) {
			each_array_7[i];
			$$renderer.push(`<path${attr("transform", `rotate(${stringify(i * 12 - 73)}) scale(1 ${stringify(.46 + (i * 31 + x) % 19 * .037)})`)} fill="#080a1c" d="M-5 3Q-7-62 18-115Q6-68 6 0Z"></path>`);
		}
		$$renderer.push(`<!--]--></g>`);
	}
	$$renderer.push(`<!--]-->`);
}
// src/lib/Pohutukawa.svelte
function Pohutukawa($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const id = props_id($$renderer);
		$$renderer.push(`<defs><g${attr("id", `${id}-spray`)}><path fill="none" stroke="#18112b" stroke-width="2" d="M0 0Q-39-35-99-25M-39-22l-19-21M-53-25l-21 12"></path><!--[-->`);
		const each_array = ensure_array_like(Array(23));
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			each_array[i];
			$$renderer.push(`<g${attr("transform", `translate(${stringify(-i * 4)} ${stringify(i * i * .059 - i * 2.42)}) rotate(${stringify(i % 2 ? 18 + i * 31 % 68 : -16 - i * 17 % 56)}) scale(${stringify(.54 + i * 19 % 12 * .041)})`)}><path${attr("fill", [
				"#17132e",
				"#211532",
				"#38203d",
				"#0c1028"
			][i % 4])} d="M1 1Q-21-14-40 1Q-14 10 1 1"></path><path fill="var(--rim,#ff975a)" opacity=".55" d="M-40 1Q-24-11-9-4Q-23-8-40 1"></path></g>`);
		}
		$$renderer.push(`<!--]--></g><g${attr("id", `${id}-flower`)}><!--[-->`);
		const each_array_1 = ensure_array_like(Array(12));
		for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
			each_array_1[i];
			$$renderer.push(`<path${attr("transform", `rotate(${stringify(i * 13 - 72)}) scale(${stringify(.55 + i * 7 % 9 * .06)})`)} fill="var(--bloom,#f04443)" d="M0 1Q-7-9-3-19L-2-13 1-23Q3-7 0 1"></path>`);
		}
		$$renderer.push(`<!--]--><path stroke="#ffb46b" stroke-width="2" stroke-dasharray="1 3" fill="none" d="M-14-4Q0-29 16-4"></path></g><g${attr("id", `${id}-branch`)}><!--[-->`);
		const each_array_2 = ensure_array_like([
			8,
			39,
			73,
			-24,
			-48
		]);
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let angle = each_array_2[$$index_2];
			$$renderer.push(`<use${attr("href", `#${id}-spray`)}${attr("transform", `rotate(${stringify(angle)}) scale(${stringify(.74 + angle * .003)})`)}></use>`);
		}
		$$renderer.push(`<!--]--><use${attr("href", `#${id}-flower`)} transform="translate(-55 -37) rotate(-55)"></use><use${attr("href", `#${id}-flower`)} transform="translate(-74 -20) rotate(-80) scale(.7)"></use></g></defs><g fill="#100d23"><path d="M1016 445Q878 348 868 263L804 188 733 167 693 171 734 161 809 174 839 201 819 151 776 109 744 94 793 108 838 147 872 214 900 223 882 113 905 38 930 88 925 205 971 273 1010 282Z"></path><path d="M918 289L819 257 777 222 720 231 680 218 721 226 780 213 825 241 891 258Z"></path><!--[-->`);
		const each_array_3 = ensure_array_like([
			[
				740,
				166,
				.86,
				8
			],
			[
				792,
				180,
				1.15,
				23
			],
			[
				828,
				163,
				1.06,
				38
			],
			[
				770,
				113,
				.83,
				-8
			],
			[
				905,
				79,
				1.24,
				-20
			],
			[
				770,
				218,
				.72,
				-20
			],
			[
				821,
				252,
				.88,
				-37
			],
			[
				875,
				264,
				.72,
				-55
			],
			[
				907,
				153,
				.9,
				25
			],
			[
				924,
				224,
				1.1,
				12
			],
			[
				980,
				279,
				1.2,
				-41
			],
			[
				990,
				138,
				1.3,
				23
			]
		]);
		for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
			let [x, y, s, r] = each_array_3[$$index_3];
			$$renderer.push(`<use${attr("href", `#${id}-branch`)}${attr("transform", `translate(${stringify(x)} ${stringify(y)}) rotate(${stringify(r)}) scale(${stringify(s)})`)}></use>`);
		}
		$$renderer.push(`<!--]--></g>`);
	});
}
// src/lib/Bay.svelte
function Bay($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const bay = props_id($$renderer);
		let { windowView = false } = $$props;
		const wings = {
			glide: "M-18 -3Q-7 -6 0 3Q4 -8 18 -9Q6 -5 1 8Q-6 0 -18 -3",
			up: "M-15 -15Q-8 -9 0 3Q4 -10 15 -16Q6 -5 1 8Q-6 -5 -15 -15",
			down: "M-16 8Q-8 1 0 3Q4 1 16 9Q6 3 1 8Q-6 4 -16 8"
		};
		[
			wings.up,
			wings.down,
			wings.up
		].join(";");
		const id = `${bay}-day`;
		const ridge = [
			[516, 408],
			[606, 393],
			[661, 386],
			[695, 367],
			[744, 346],
			[771, 329],
			[807, 315],
			[840, 305],
			[885, 289],
			[917, 288],
			[938, 295],
			[1e3, 282]
		];
		const slope = [
			[600, 452],
			[627, 448],
			[709, 430],
			[741, 411],
			[769, 412],
			[810, 388],
			[866, 371],
			[887, 378],
			[1e3, 350]
		];
		const at = (line, x) => {
			const i = Math.max(1, line.findIndex(([px]) => px >= x));
			const [[x0, y0], [x1, y1]] = [line[i - 1], line[i]];
			return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
		};
		const houses = Array.from({ length: 120 }, (_, i) => {
			const x = 560 + i * 211.7 % 440;
			const top = at(ridge, x) + 4, bottom = at(slope, x) + 6;
			const depth = (i * .618 % 1) ** .8;
			return {
				x,
				y: top + (bottom - top) * depth,
				s: .45 + depth * .75,
				wall: i % 3,
				lit: i * 7 % 5 < 2,
				wide: i % 4 === 0,
				flip: i % 2
			};
		}).sort((a, b) => a.y - b.y);
		$$renderer.push(`<div class="horizons svelte-enci3r"><!--[-->`);
		const each_array = ensure_array_like(["day", "night"]);
		for (let $$index_2 = 0, $$length = each_array.length; $$index_2 < $$length; $$index_2++) {
			let palette = each_array[$$index_2];
			const id = `${bay}-${palette}`;
			$$renderer.push(`<div${attr_class(`horizon ${stringify(palette)}`, "svelte-enci3r")}><svg data-depth="0" viewBox="0 0 1000 800" aria-hidden="true" class="svelte-enci3r"><defs class="svelte-enci3r"><linearGradient${attr("id", `${id}-mist`)} x2="0" y2="1" class="svelte-enci3r"><stop stop-color="var(--gold,#ff9273)" stop-opacity="0" class="svelte-enci3r"></stop><stop offset="1" stop-color="var(--gold,#ffc180)" stop-opacity=".48" class="svelte-enci3r"></stop></linearGradient><linearGradient${attr("id", `${id}-sky`)} x2="0" y2="1" class="svelte-enci3r"><stop stop-color="#100e32" class="svelte-enci3r"></stop><stop offset=".33" stop-color="var(--zenith,#593577)" class="svelte-enci3r"></stop><stop offset=".66" stop-color="var(--rose,#f95170)" class="svelte-enci3r"></stop><stop offset="1" stop-color="var(--gold,#ffd486)" class="svelte-enci3r"></stop></linearGradient><radialGradient${attr("id", `${id}-halo`)} class="svelte-enci3r"><stop stop-color="var(--light,#fffca3)" class="svelte-enci3r"></stop><stop offset=".35" stop-color="var(--gold,#ffad3e)" stop-opacity=".85" class="svelte-enci3r"></stop><stop offset="1" stop-color="var(--gold,#ff8e43)" stop-opacity="0" class="svelte-enci3r"></stop></radialGradient><linearGradient${attr("id", `${id}-sea`)} x2="0" y2="1" class="svelte-enci3r"><stop stop-color="var(--gold,#fc926c)" class="svelte-enci3r"></stop><stop offset=".28" stop-color="var(--cloud,#cf6380)" class="svelte-enci3r"></stop><stop offset=".64" stop-color="#58356f" class="svelte-enci3r"></stop><stop offset="1" stop-color="#26214d" class="svelte-enci3r"></stop></linearGradient><radialGradient${attr("id", `${id}-wake`)} cy=".12" r=".86" gradientTransform="translate(.21 0) scale(.58 1)" class="svelte-enci3r"><stop stop-color="var(--light,#fff7ae)" class="svelte-enci3r"></stop><stop offset=".32" stop-color="var(--gold,#ffad57)" class="svelte-enci3r"></stop><stop offset="1" stop-color="var(--rose,#ff8665)" stop-opacity="0" class="svelte-enci3r"></stop></radialGradient><path${attr("id", `${id}-bank`)} d="M516 408l39-8 24-1 27-6 37-1 18-6-10-3-37 1 26-5 25-1 13-9 17-2 13-11 36-10 27-17 21-3 15-11 24-2 9-8 23-3 22-13 32-1 21 7 62-13v195l-175-4-73-23-64-3-25-12 54-2-26-8-48-4 41-5z" class="svelte-enci3r"></path></defs><path${attr("fill", `url(#${id}-sky)`)} d="M0 -110H1000V368H0z" class="svelte-enci3r"></path><ellipse class="glow svelte-enci3r" cx="486" cy="279" rx="308" ry="192"${attr("fill", `url(#${id}-halo)`)}></ellipse><!--[-->`);
			const each_array_1 = ensure_array_like(Array(56));
			for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
				each_array_1[i];
				$$renderer.push(`<circle${attr("cx", i * 173 % 997)}${attr("cy", 40 + i * i * 13 % 166)}${attr("r", i % 4 === 0 ? 1.5 : .8)} fill="#ffe8cb" opacity=".73" class="svelte-enci3r"></circle>`);
			}
			$$renderer.push(`<!--]--><g fill="var(--cloud,#ff8292)" opacity=".58" class="svelte-enci3r"><path d="M0 73Q270 225 574 160Q431 184 317 163L390 165Q187 149 0 42zM1000 42Q813 164 558 196Q718 189 831 152L767 178Q899 155 1000 96z" class="svelte-enci3r"></path><path d="M0 193Q145 263 455 235L368 233Q261 221 215 199L252 220Q108 191 0 125zM1000 182Q801 243 594 243L724 231L691 229Q849 215 1000 137z" class="svelte-enci3r"></path></g><path fill="var(--cloud,#ff9695)" d="M289 176q93 15 205 3l-47 8 64-3q-104 15-222-8m286 34q126-20 228-53l-64 26 28-4q-105 25-192 31M220 228l114 22 64-1-47 5 48 6q-107-9-179-32" class="svelte-enci3r"></path><g fill="var(--light,#ffdda2)" opacity=".66" class="svelte-enci3r"><path d="M199 204q128 46 232 31l-46 6 35 1-77 2zm349 56q93-10 170-40l-58 23 19-3zm-220-97q76 21 226 1-118 24-226-1zm214 34q89-12 155-33l-50 19 15-1z" class="svelte-enci3r"></path><path d="M263 267l103 4-21-3 71 5-91 2zm284-108 116-27-51 16zm-246 33 76 12-34-2zm-32-40 44 12-37-6z" class="svelte-enci3r"></path></g><g class="body svelte-enci3r"><g fill="none" stroke="var(--light,#fffbc8)" stroke-width="2.2" class="svelte-enci3r"><circle class="halo svelte-enci3r" cx="486" cy="267" r="64"></circle><circle class="pulse svelte-enci3r" cx="486" cy="267" r="57"></circle><circle class="pulse late svelte-enci3r" cx="486" cy="267" r="57"></circle></g><circle class="orb svelte-enci3r" cx="486" cy="267" r="56" fill="var(--light,#fffbc8)"></circle><g class="moon svelte-enci3r" fill="#8ab1e5" opacity=".4"><path d="M461 241l10-12 10 4 1 9 10 7-5 14-13 1-5 8-14-10zM504 222l16 10 4 12-9 5-14-8zM495 279l7-12 16 6 6 13-17 9z" class="svelte-enci3r"></path><circle cx="446" cy="268" r="5" class="svelte-enci3r"></circle><circle cx="485" cy="223" r="3" class="svelte-enci3r"></circle><circle cx="489" cy="280" r="4" class="svelte-enci3r"></circle></g></g><g class="leaving svelte-enci3r">`);
			if (palette === "night") $$renderer.push(`<!--[0--><circle cx="486" cy="267" r="56" fill="#fffbc8" class="svelte-enci3r"></circle>`);
			else $$renderer.push(`<!--[-1--><circle cx="486" cy="267" r="56" fill="#d0fbff" class="svelte-enci3r"></circle><g fill="#8ab1e5" opacity=".36" class="svelte-enci3r"><path d="M461 241l10-12 10 4 1 9 10 7-5 14-13 1-5 8-14-10zM504 222l16 10 4 12-9 5-14-8zM495 279l7-12 16 6 6 13-17 9z" class="svelte-enci3r"></path><circle cx="446" cy="268" r="5" class="svelte-enci3r"></circle><circle cx="485" cy="223" r="3" class="svelte-enci3r"></circle><circle cx="489" cy="280" r="4" class="svelte-enci3r"></circle></g>`);
			$$renderer.push(`<!--]--></g><path fill="var(--gold,#ffb75e)" d="M170 264l311 11-192 2zm296 29 372-24-157 21zM310 202l127 7-70 1zM513 247l118-6-41 5z" class="svelte-enci3r"></path><g fill="#291943" class="svelte-enci3r"><!--[-->`);
			const each_array_2 = ensure_array_like([
				[
					580,
					225,
					-9,
					.8,
					0,
					1.12
				],
				[
					627,
					239,
					0,
					.52,
					-.43,
					.98
				],
				[
					610,
					204,
					0,
					.42,
					-.71,
					.9
				],
				[
					300,
					180,
					6,
					.36,
					-.23,
					1.05
				]
			]);
			for (let $$index_1 = 0, $$length = each_array_2.length; $$index_1 < $$length; $$index_1++) {
				let [x, y, r, k, d, t] = each_array_2[$$index_1];
				$$renderer.push(`<g class="flight svelte-enci3r"${attr_style(`animation-delay:${stringify(d * 21 - 14)}s`)}><g${attr("transform", `translate(${stringify(x)} ${stringify(y)}) rotate(${stringify(r)}) scale(${stringify(k)})`)} class="svelte-enci3r"><g class="svelte-enci3r">`);
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--><path${attr("d", wings.glide)} class="svelte-enci3r">`);
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></path></g></g></g>`);
			}
			$$renderer.push(`<!--]--></g></svg> <svg data-depth="0.32" viewBox="0 0 1000 800" aria-hidden="true" class="svelte-enci3r"><path fill="var(--far,#c45b79)" d="M0 252C10.0 250.5 40.0 243.8 60 243C80.0 242.2 98.3 248.2 120 247C141.7 245.8 168.3 236.5 190 236C211.7 235.5 231.7 242.0 250 244C268.3 246.0 283.3 245.0 300 248C316.7 251.0 333.3 257.3 350 262C366.7 266.7 383.3 272.0 400 276C416.7 280.0 433.3 283.8 450 286C466.7 288.2 483.3 289.7 500 289C516.7 288.3 533.3 285.8 550 282C566.7 278.2 583.3 271.3 600 266C616.7 260.7 633.3 254.2 650 250C666.7 245.8 683.3 244.0 700 241C716.7 238.0 733.3 232.5 750 232C766.7 231.5 781.7 235.5 800 238C818.3 240.5 841.7 246.2 860 247C878.3 247.8 893.3 242.2 910 243C926.7 243.8 945.0 251.2 960 252C975.0 252.8 993.3 248.7 1000 248v105H0z" class="svelte-enci3r"></path><path fill="var(--ridge,#873e74)" d="M0 271C11.7 270.2 46.7 265.0 70 266C93.3 267.0 118.3 276.0 140 277C161.7 278.0 180.0 270.7 200 272C220.0 273.3 240.0 282.3 260 285C280.0 287.7 298.3 285.8 320 288C341.7 290.2 368.3 295.5 390 298C411.7 300.5 428.3 301.7 450 303C471.7 304.3 496.7 306.3 520 306C543.3 305.7 568.3 302.0 590 301C611.7 300.0 628.3 302.0 650 300C671.7 298.0 696.7 291.8 720 289C743.3 286.2 768.3 285.2 790 283C811.7 280.8 830.0 278.2 850 276C870.0 273.8 891.7 271.7 910 270C928.3 268.3 945.0 267.0 960 266C975.0 265.0 993.3 264.3 1000 264v141H0z" class="svelte-enci3r"></path><path fill="#4d3067" d="M0 292C16.7 293.3 68.3 297.2 100 300C131.7 302.8 163.3 306.8 190 309C216.7 311.2 236.7 311.5 260 313C283.3 314.5 303.3 316.3 330 318C356.7 319.7 391.7 321.5 420 323C448.3 324.5 473.3 327.2 500 327C526.7 326.8 556.7 322.3 580 322C603.3 321.7 616.7 325.7 640 325C663.3 324.3 693.3 320.7 720 318C746.7 315.3 773.3 311.7 800 309C826.7 306.3 855.0 304.0 880 302C905.0 300.0 930.0 298.3 950 297C970.0 295.7 991.7 294.5 1000 294v108H0z" class="svelte-enci3r"></path><path${attr("fill", `url(#${id}-mist)`)} d="M0 303h1000v53H0z" class="svelte-enci3r"></path><path${attr("fill", `url(#${id}-sea)`)} d="M0 355h1000v162H0z" class="svelte-enci3r"></path><path${attr("fill", `url(#${id}-wake)`)} d="M367 355h238v120H367z" class="svelte-enci3r"></path><path fill="#422858" opacity=".46" d="M0 355h415l-76 3 16 2-62 4 39 5-187 13zM548 355h330v60l-344-46 91-2-53-5 37-2z" class="svelte-enci3r"></path></svg></div>`);
		}
		$$renderer.push(`<!--]--></div> <svg data-depth="0.32" viewBox="0 0 1000 800" aria-hidden="true" class="svelte-enci3r"><!--[-->`);
		const each_array_3 = ensure_array_like(Array(5));
		for (let layer = 0, $$length = each_array_3.length; layer < $$length; layer++) {
			each_array_3[layer];
			$$renderer.push(`<g class="current svelte-enci3r"${attr_style(`animation-delay:-${stringify(layer * 1.7)}s`)}${attr("fill", layer % 2 ? "#352453" : "var(--light,#ffc88f)")}${attr("opacity", layer % 2 ? .35 : .24)}><!--[-->`);
			const each_array_4 = ensure_array_like(Array(22));
			for (let i = 0, $$length = each_array_4.length; i < $$length; i++) {
				each_array_4[i];
				const n = i * 5 + layer;
				$$renderer.push(`<path${attr("transform", `translate(${stringify(224 + n * 173 % 436)} ${stringify(357 + n * n * .008)}) scale(${stringify(.24 + n % 7 * .09)} ${stringify(.23 + n * .009)})`)} d="M0 0q19-3 40-1l27 1-30 1-6 1z" class="svelte-enci3r"></path>`);
			}
			$$renderer.push(`<!--]--></g>`);
		}
		$$renderer.push(`<!--]--><!--[-->`);
		const each_array_5 = ensure_array_like(Array(35));
		for (let i = 0, $$length = each_array_5.length; i < $$length; i++) {
			each_array_5[i];
			$$renderer.push(`<path class="ripple svelte-enci3r"${attr_style(`animation-delay:-${stringify(i * .73)}s`)} fill="var(--light,#fff6ac)" transform-origin="486px 355px"${attr("d", `M${stringify(468 - i * .48 + Math.sin(i * 47) * i * .73)} ${stringify(356 + i * 1.3 + i * i * .044)}q${stringify(10 + i % 13)} -1.8 29 -.6l${stringify(6 + i % 5 * 6)} .5-19 1.1-7 .8z`)}></path>`);
		}
		$$renderer.push(`<!--]--><path fill="#563362" d="M228 369l18-3 11-4 8-1 5-3 6 1 13-1 5 5 18 3 6 3zM513 355l72-8 10-5 31-2 66-26 53 54z" class="svelte-enci3r"></path><path fill="var(--light,#ffd89d)" opacity=".64" d="M524 356l63-4 12 2 34-1-5 2-41-1zM380 355l34-2 21 2zM238 370l50-2 34 2z" class="svelte-enci3r"></path><use${attr("href", `#${id}-bank`)} fill="#3c2c5f" class="svelte-enci3r"></use><clipPath${attr("id", `${id}-hill`)} class="svelte-enci3r"><use${attr("href", `#${id}-bank`)} class="svelte-enci3r"></use></clipPath><g${attr("clip-path", `url(#${id}-hill)`)} class="svelte-enci3r"><!--[-->`);
		const each_array_6 = ensure_array_like(houses);
		for (let $$index_6 = 0, $$length = each_array_6.length; $$index_6 < $$length; $$index_6++) {
			let h = each_array_6[$$index_6];
			$$renderer.push(`<g${attr("transform", `translate(${stringify(h.x.toFixed(1))} ${stringify(h.y.toFixed(1))}) scale(${stringify(h.flip ? -h.s : h.s)} ${stringify(h.s)})`)} class="svelte-enci3r"><path fill="#24183f" opacity=".5" d="M-8 8h18l-3 3H-8z" class="svelte-enci3r"></path><path${attr("fill", [
				"var(--far,#c45b79)",
				"var(--ridge,#a24c78)",
				"var(--cloud,#d77486)"
			][h.wall])}${attr("d", `M-7 0h${stringify(h.wide ? 17 : 13)}v9H-7z`)} class="svelte-enci3r"></path><path fill="var(--shadow,#5b2b4c)"${attr("d", `M-8.5 .5 -.5-6.5 7.5.5z${h.wide ? "M5 0l4-4h3v4" : ""}`)} class="svelte-enci3r"></path><path${attr("fill", h.lit ? "#ffd48e" : "var(--shadow,#6e3a58)")} d="M-4 2.8h3v3h-3zm6 0h3v3H2z" class="svelte-enci3r"></path></g>`);
		}
		$$renderer.push(`<!--]--></g><path fill="#211d47" d="M627 448l82-18 32-19 28 1 41-24 56-17 21 7 113-28v172H603z" class="svelte-enci3r"></path><path fill="var(--light,#ffce94)" opacity=".71" d="M517 409l39-8 24-1 26-6 38-1 18-6-17 8-34 1-29 6-22 1z" class="svelte-enci3r"></path><g class="ferry svelte-enci3r"><path fill="var(--light,#ffefc4)" opacity=".63" d="M366 410l-39-1 21 3-41 2 63-1 7 2 49-4z" class="svelte-enci3r"></path><path fill="#ffdeaa" d="M368 406l32-2 22-1-6-3h-4v-5h-3v4h-13v-6h-5v6h-5v-2h-4v5h-11zM355 412h64l-38 2z" class="svelte-enci3r"></path><path fill="#322046" d="M365 405h61l-7 5h-48zm11-3h38v1h-38zm15-10h5v4h-5z" class="svelte-enci3r"></path></g></svg> `);
		if (!windowView) {
			$$renderer.push(`<!--[0--><svg data-depth=".92" viewBox="0 0 1000 800" aria-hidden="true" class="svelte-enci3r">`);
			Kelburn($$renderer, {});
			$$renderer.push(`<!----></svg>`);
		} else {
			$$renderer.push(`<!--[-1--><svg data-depth=".6" viewBox="0 0 1000 800" aria-hidden="true" class="svelte-enci3r"><g transform="translate(8 -4)" class="svelte-enci3r">`);
			Pohutukawa($$renderer, {});
			$$renderer.push(`<!----></g></svg>`);
		}
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/Harbour.svelte
function Harbour($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const theme = getTheme();
		$$renderer.push(`<div${attr_class("scene svelte-1jcgwc2", void 0, { "discover": theme.automatic })}><div class="landscape svelte-1jcgwc2" aria-hidden="true">`);
		Bay($$renderer, {});
		$$renderer.push(`<!----> <!--[-->`);
		const each_array = ensure_array_like(Array(17));
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			each_array[i];
			$$renderer.push(`<i${attr_style(`left:${stringify(i * 37 % 60 + 5)}%;top:${stringify(i * 17 % 14 + 5)}%;animation-delay:-${stringify(i * .71)}s`)} class="svelte-1jcgwc2"></i>`);
		}
		$$renderer.push(`<!--]--> <span class="meteor svelte-1jcgwc2"></span></div> <div class="canopy svelte-1jcgwc2" aria-hidden="true"><svg data-depth="1.85" data-anchor="" viewBox="0 0 1000 800" class="svelte-1jcgwc2">`);
		Pohutukawa($$renderer, {});
		$$renderer.push(`<!----></svg></div> <button class="sky svelte-1jcgwc2" aria-label="Night mode"${attr("aria-pressed", theme.night)}></button></div>`);
	});
}
// src/lib/Desk.svelte
function Desk($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getTheme();
		let { profile } = $$props;
		$$renderer.push(`<section class="section svelte-1hvp1mq" id="contact"><div class="wrap svelte-1hvp1mq" data-reveal=""><h2 class="svelte-1hvp1mq">Say hello<span class="svelte-1hvp1mq">.</span></h2> <p class="svelte-1hvp1mq">Keen to hear what you’re building, or to talk agents and dev tools. Email’s the quickest way to reach me.</p> <a class="button primary svelte-1hvp1mq"${attr("href", `mailto:${stringify(profile.email)}`)}>`);
		Icon($$renderer, { name: "mail" });
		$$renderer.push(`<!---->${escape_html(profile.email)}</a> <div class="social svelte-1hvp1mq"><a${attr("href", profile.links.github)} aria-label="GitHub" title="GitHub" rel="me noopener" class="svelte-1hvp1mq">`);
		Icon($$renderer, { name: "github" });
		$$renderer.push(`<!----></a> <a${attr("href", profile.links.x)} aria-label="X" title="X" rel="me noopener" class="svelte-1hvp1mq">`);
		Icon($$renderer, { name: "x" });
		$$renderer.push(`<!----></a> <a${attr("href", profile.links.linkedin)} aria-label="LinkedIn" title="LinkedIn" rel="me noopener" class="svelte-1hvp1mq">`);
		Icon($$renderer, { name: "linkedin" });
		$$renderer.push(`<!----></a></div></div> `);
		$$renderer.push(`<!--[-1--><div class="studio svelte-1hvp1mq" aria-hidden="true"></div>`);
		$$renderer.push(`<!--]--></section>`);
	});
}
// src/lib/ActivityTicker.svelte
function ActivityTicker($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let lines = [];
		let index = 0;
		let typed = 0;
		let typing = true;
		const line = derived(() => lines[index]);
		derived(() => line() ? line().parts.reduce((n, p) => n + p.text.length, 0) : 0);
		const shown = derived(() => {
			let left = typed;
			return (line()?.parts ?? []).map((p) => {
				const text = p.text.slice(0, Math.max(0, left));
				left -= p.text.length;
				return {
					...p,
					text
				};
			}).filter((p) => p.text);
		});
		$$renderer.push(`<p class="ticker svelte-khrsc4" aria-live="off">`);
		if (line()) {
			$$renderer.push(`<!--[0--><span class="text svelte-khrsc4"><!--[-->`);
			const each_array = ensure_array_like(shown());
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let part = each_array[$$index];
				if (part.href) $$renderer.push(`<!--[0--><a${attr("href", part.href)} rel="noopener" class="svelte-khrsc4">${escape_html(part.text)}</a>`);
				else $$renderer.push(`<!--[-1-->${escape_html(part.text)}`);
				$$renderer.push(`<!--]-->`);
			}
			$$renderer.push(`<!--]--></span> <span${attr_class("cursor svelte-khrsc4", void 0, { "typing": typing })} aria-hidden="true"></span> `);
			if (line().bar && false);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></p>`);
	});
}
// src/lib/ProjectCard.svelte
function ProjectCard($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { p } = $$props;
		let playing = false;
		const pixel = derived(() => /\.png$/.test(p.icon ?? ""));
		const live = derived(() => p.links.site ?? p.links.repo);
		const cells = Array.from({ length: 154 }, (_, i) => (i * 37 + i % 7 * 11 + i * i % 13) % 5);
		const quotas = [
			{
				id: "amp",
				name: "Amp",
				a: 67,
				b: 18,
				d: 7
			},
			{
				id: "codex",
				name: "Codex",
				a: 34,
				b: 88,
				d: 9
			},
			{
				id: "copilot",
				name: "Copilot",
				a: 92,
				b: 55,
				d: 11
			}
		];
		const clients = [{
			y: 92,
			label: "Mobile app"
		}, {
			y: 158,
			label: "Web platform"
		}];
		const stores = [
			{
				y: 70,
				label: "SQL Server"
			},
			{
				y: 125,
				label: "Blob storage"
			},
			{
				y: 180,
				label: "Telemetry"
			}
		];
		const requests = [
			[
				"GET",
				"/jobs?status=staged",
				200,
				38
			],
			[
				"POST",
				"/inventory/items",
				201,
				112
			],
			[
				"GET",
				"/jobs/2841/items",
				200,
				64
			],
			[
				"PATCH",
				"/items/9312",
				200,
				51
			],
			[
				"GET",
				"/schedule?week=50",
				200,
				27
			],
			[
				"POST",
				"/auth/refresh",
				200,
				19
			],
			[
				"GET",
				"/contacts?q=tay",
				200,
				33
			],
			[
				"POST",
				"/items/9312/photos",
				201,
				284
			]
		];
		$$renderer.push(`<article class="project card svelte-1bbt3rq"${attr_style(`--tone: ${stringify(p.accent ?? "var(--accent)")}`)}><div${attr_class(`shot ${stringify(p.slug)}`, "svelte-1bbt3rq", { "playing": playing })}><div class="art svelte-1bbt3rq" aria-hidden="true">`);
		if (p.slug === "stoke") {
			$$renderer.push(`<!--[0--><div class="graph svelte-1bbt3rq"><!--[-->`);
			const each_array = ensure_array_like(cells);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let level = each_array[$$index];
				$$renderer.push(`<i${attr_style(`--l: ${stringify(level)}`)} class="svelte-1bbt3rq"></i>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else if (p.slug === "lastpeek") $$renderer.push(`<!--[1--><span class="bubble one svelte-1bbt3rq"></span><span class="bubble two svelte-1bbt3rq"></span><span class="bubble three svelte-1bbt3rq"></span>`);
		else if (p.slug === "rashun") {
			$$renderer.push(`<!--[2--><div class="menubar svelte-1bbt3rq"><!--[-->`);
			const each_array_1 = ensure_array_like(quotas);
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let q = each_array_1[$$index_1];
				$$renderer.push(`<span class="mini svelte-1bbt3rq"${attr_style(`--a: ${stringify(q.a)}; --b: ${stringify(q.b)}; --d: ${stringify(q.d)}s; --c: var(--${stringify(q.id)})`)}><img${attr("src", `/projects/rashun/${stringify(q.id)}.png`)} alt="" width="32" height="32" loading="lazy" class="svelte-1bbt3rq"/></span>`);
			}
			$$renderer.push(`<!--]--> <b class="svelte-1bbt3rq">Thu 5 Mar  1:51 pm</b></div> <div class="dropdown svelte-1bbt3rq"><!--[-->`);
			const each_array_2 = ensure_array_like(quotas);
			for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
				let q = each_array_2[$$index_2];
				$$renderer.push(`<div class="row svelte-1bbt3rq"${attr_style(`--a: ${stringify(q.a)}; --b: ${stringify(q.b)}; --d: ${stringify(q.d)}s; --c: var(--${stringify(q.id)})`)}><p class="svelte-1bbt3rq"><img${attr("src", `/projects/rashun/${stringify(q.id)}.png`)} alt="" width="32" height="32" loading="lazy" class="svelte-1bbt3rq"/>${escape_html(q.name)}</p> <span class="meter svelte-1bbt3rq"><i class="svelte-1bbt3rq"></i></span></div>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else if (p.slug === "homestagedit-mobile") {
			$$renderer.push(`<!--[3--><svg class="plan svelte-1bbt3rq" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice"><g class="walls svelte-1bbt3rq"><path d="M24 24h352v202H24z" class="svelte-1bbt3rq"></path><path d="M196 24v62M196 120v24h58M290 144h86M24 144h76M136 144v82M136 144h24M254 144v82" class="svelte-1bbt3rq"></path></g><g class="furniture svelte-1bbt3rq"><rect x="46" y="40" width="104" height="26" rx="8" class="svelte-1bbt3rq"></rect><rect x="58" y="80" width="80" height="40" rx="6" class="svelte-1bbt3rq"></rect><rect x="236" y="52" width="104" height="48" rx="10" class="svelte-1bbt3rq"></rect><!--[-->`);
			const each_array_3 = ensure_array_like([
				252,
				280,
				308
			]);
			for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
				let x = each_array_3[$$index_3];
				$$renderer.push(`<circle${attr("cx", x + 8)} cy="40" r="6" class="svelte-1bbt3rq"></circle><circle${attr("cx", x + 8)} cy="112" r="6" class="svelte-1bbt3rq"></circle>`);
			}
			$$renderer.push(`<!--]--><rect x="44" y="164" width="72" height="50" rx="6" class="svelte-1bbt3rq"></rect><rect x="282" y="186" width="74" height="26" rx="4" class="svelte-1bbt3rq"></rect><circle cx="180" cy="196" r="14" class="svelte-1bbt3rq"></circle></g></svg>`);
		} else if (p.slug === "homestagedit-api") {
			$$renderer.push(`<!--[4--><svg class="flow svelte-1bbt3rq" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid meet"><!--[-->`);
			const each_array_4 = ensure_array_like(clients);
			for (let i = 0, $$length = each_array_4.length; i < $$length; i++) {
				let c = each_array_4[i];
				$$renderer.push(`<path${attr("id", `api-in-${stringify(i)}`)} class="wire svelte-1bbt3rq"${attr("d", `M122 ${stringify(c.y)}C142 ${stringify(c.y)} 142 125 152 125`)}></path><g class="node svelte-1bbt3rq"${attr("transform", `translate(8 ${stringify(c.y - 13)})`)}><rect width="114" height="26" rx="8" class="svelte-1bbt3rq"></rect><circle cx="13" cy="13" r="2.8" class="svelte-1bbt3rq"></circle><text x="23" y="17" class="svelte-1bbt3rq">${escape_html(c.label)}</text></g><circle class="packet svelte-1bbt3rq" r="2.4"><animateMotion dur="2.4s"${attr("begin", `${stringify(i * .9)}s`)} repeatCount="indefinite" class="svelte-1bbt3rq"><mpath${attr("href", `#api-in-${stringify(i)}`)} class="svelte-1bbt3rq"></mpath></animateMotion></circle><circle class="packet back svelte-1bbt3rq" r="2"><animateMotion dur="2.4s"${attr("begin", `${stringify(1.2 + i * .9)}s`)} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" class="svelte-1bbt3rq"><mpath${attr("href", `#api-in-${stringify(i)}`)} class="svelte-1bbt3rq"></mpath></animateMotion></circle>`);
			}
			$$renderer.push(`<!--]--><!--[-->`);
			const each_array_5 = ensure_array_like(stores);
			for (let i = 0, $$length = each_array_5.length; i < $$length; i++) {
				let st = each_array_5[i];
				$$renderer.push(`<path${attr("id", `api-out-${stringify(i)}`)} class="wire svelte-1bbt3rq"${attr("d", `M248 125C264 125 264 ${stringify(st.y)} 280 ${stringify(st.y)}`)}></path><g class="node store svelte-1bbt3rq"${attr("transform", `translate(280 ${stringify(st.y - 13)})`)}><rect width="112" height="26" rx="8" class="svelte-1bbt3rq"></rect><circle cx="13" cy="13" r="2.8" class="svelte-1bbt3rq"></circle><text x="23" y="17" class="svelte-1bbt3rq">${escape_html(st.label)}</text></g><circle class="packet svelte-1bbt3rq" r="2.4"><animateMotion dur="1.8s"${attr("begin", `${stringify(.4 + i * .6)}s`)} repeatCount="indefinite" class="svelte-1bbt3rq"><mpath${attr("href", `#api-out-${stringify(i)}`)} class="svelte-1bbt3rq"></mpath></animateMotion></circle>`);
			}
			$$renderer.push(`<!--]--></svg> <div class="log svelte-1bbt3rq"><div class="lines svelte-1bbt3rq"><!--[-->`);
			const each_array_6 = ensure_array_like([...requests, ...requests]);
			for (let $$index_6 = 0, $$length = each_array_6.length; $$index_6 < $$length; $$index_6++) {
				let [method, path, code, ms] = each_array_6[$$index_6];
				$$renderer.push(`<p class="svelte-1bbt3rq"><b class="svelte-1bbt3rq">${escape_html(method)}</b><span class="svelte-1bbt3rq">${escape_html(path)}</span><i class="svelte-1bbt3rq">${escape_html(code)}</i><em class="svelte-1bbt3rq">${escape_html(ms)} ms</em></p>`);
			}
			$$renderer.push(`<!--]--></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (p.icon) $$renderer.push(`<!--[0--><img${attr_class("icon svelte-1bbt3rq", void 0, { "pixel": pixel() })}${attr("data-icon", p.slug)}${attr("src", p.icon)} alt="" width="128" height="128" loading="lazy"/>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (p.motion) $$renderer.push(`<!--[0--><video${attr("src", p.motion)}${attr("poster", p.motion.replace(/\.mp4$/, ".webp"))} muted="" loop="" playsinline="" preload="none"${attr("aria-label", `${stringify(p.title)} in action`)} tabindex="-1" class="svelte-1bbt3rq"></video>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="body svelte-1bbt3rq"><div class="meta svelte-1bbt3rq"><span class="kind svelte-1bbt3rq">${escape_html(p.kind.split(" · ")[0])}</span></div> <h3 class="svelte-1bbt3rq">${escape_html(p.title)}</h3> <p class="svelte-1bbt3rq">${escape_html(p.tagline)}</p> <div class="actions svelte-1bbt3rq">`);
		if (live()) {
			$$renderer.push(`<!--[0--><a class="go svelte-1bbt3rq"${attr("href", live())}>${escape_html(p.links.siteLabel ?? "Check it out")} `);
			Icon($$renderer, {
				name: "external",
				size: 15
			});
			$$renderer.push(`<!----></a>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <a class="more svelte-1bbt3rq"${attr("href", `/projects/${stringify(p.slug)}`)}${attr("aria-label", `Read more about ${stringify(p.title)}`)}>Read more `);
		Icon($$renderer, {
			name: "arrow",
			size: 15
		});
		$$renderer.push(`<!----></a></div></div></article>`);
	});
}
// src/lib/PostCard.svelte
function PostCard($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { post } = $$props;
		$$renderer.push(`<a${attr("href", `/writing/${stringify(post.slug)}`)} class="svelte-1xt05xz"><img${attr("src", post.cover ?? "/images/desk.webp")} alt="" width="104" height="62" loading="lazy" class="svelte-1xt05xz"/> <strong class="svelte-1xt05xz">${escape_html(post.title)}</strong> <time${attr("datetime", post.date)} class="svelte-1xt05xz">${escape_html(formatDate(post.date))} · ${escape_html(post.readingMinutes)} min read</time> `);
		Icon($$renderer, {
			name: "arrow",
			size: 18
		});
		$$renderer.push(`<!----></a>`);
	});
}
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data } = $$props;
		const profile = derived(() => data.profile), projects = derived(() => data.projects), posts = derived(() => data.posts);
		const theme = getTheme();
		let allPosts = false;
		derived(() => {
			const count = /* @__PURE__ */ new Map();
			for (const t of posts().flatMap((p) => p.tags)) count.set(t, (count.get(t) ?? 0) + 1);
			return [...count].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).map(([t]) => t);
		});
		const shownPosts = derived(() => {
			return posts().slice(0, 3);
		});
		const hour = derived(() => theme.hour), minute = derived(() => theme.minute), weekday = derived(() => theme.weekday);
		const time = derived(() => minute() ? `${hour() % 12 || 12}:${minute()} ${hour() < 12 ? "AM" : "PM"}` : "");
		const dark = derived(() => hour() < 6 || hour() >= 20);
		const hint = derived(() => {
			if (!minute()) return "";
			if (hour() < 1) return "So much for an early night";
			if (hour() < 6) return "Asleep. My agents might not be.";
			if (hour() < 9) return "One quick fix before breakfast";
			if (hour() >= 23) return "Still on that “one last change”";
			if (hour() >= 21) return "Right, one last change…";
			if (weekday() === "Sat" || weekday() === "Sun") return "Working on side projects";
			if (hour() < 17) return "Working at Autohive";
			return "Working on side projects";
		});
		const span = (r) => `${formatDate(r.start)} – ${r.end ? formatDate(r.end) : "Now"}`;
		Seo($$renderer, {
			title: "Alex Heffernan · AI software engineer in Wellington, NZ",
			description: profile().description,
			type: "profile",
			jsonld: [{
				"@type": "ProfilePage",
				mainEntity: {
					"@type": "Person",
					"@id": "https://alexheffernan.dev/#alex",
					name: profile().name,
					alternateName: profile().shortName,
					url: profile().url,
					image: "https://alexheffernan.dev/images/headshot.webp",
					jobTitle: "AI Software Engineer",
					worksFor: {
						"@type": "Organization",
						name: "Autohive",
						url: "https://autohive.com"
					},
					alumniOf: [{
						"@type": "CollegeOrUniversity",
						name: "Victoria University of Wellington"
					}, {
						"@type": "HighSchool",
						name: "St Patrick's College Silverstream"
					}],
					hasCredential: {
						"@type": "EducationalOccupationalCredential",
						credentialCategory: "degree",
						name: "Bachelor of Engineering with Honours (First Class) in Software Engineering"
					},
					address: {
						"@type": "PostalAddress",
						addressLocality: "Wellington",
						addressCountry: "NZ"
					},
					knowsAbout: [
						"AI agents",
						"LLMs",
						"Software engineering",
						"C#",
						".NET",
						"TypeScript",
						"Svelte",
						"Rust",
						"Swift"
					],
					sameAs: [
						profile().links.github,
						profile().links.x,
						profile().links.linkedin
					]
				}
			}, {
				"@type": "WebSite",
				name: "Alex Heffernan",
				url: profile().url
			}]
		});
		$$renderer.push(`<!----> <section class="hero-band svelte-1uha8ag">`);
		Harbour($$renderer, {});
		$$renderer.push(`<!----> <div class="hero wrap svelte-1uha8ag"><div class="hero-copy svelte-1uha8ag"><div${attr_class("location svelte-1uha8ag", void 0, { "dark": dark() })}><img data-opening="" fetchpriority="high" src="/images/avatar.webp" width="64" height="64"${attr("alt", profile().name)} class="svelte-1uha8ag"/> <div class="svelte-1uha8ag"><div class="clock svelte-1uha8ag">Wellington, NZ <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="svelte-1uha8ag">`);
		if (dark()) $$renderer.push(`<!--[0--><path d="M10 2A10 10 0 1 0 22 14 9 9 0 0 1 10 2" class="svelte-1uha8ag"></path>`);
		else $$renderer.push(`<!--[-1--><circle cx="12" cy="12" r="5" class="svelte-1uha8ag"></circle><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4" class="svelte-1uha8ag"></path>`);
		$$renderer.push(`<!--]--></svg> ${escape_html(time())}</div> <!---->`);
		$$renderer.push(`<small class="svelte-1uha8ag">${escape_html(hint())}</small>`);
		$$renderer.push(`<!----></div></div> <h1${attr("aria-label", profile().name)} class="svelte-1uha8ag"><span aria-hidden="true" class="svelte-1uha8ag">${escape_html(profile().name.split(" ")[0])}</span><br class="svelte-1uha8ag"/><span aria-hidden="true" class="svelte-1uha8ag">${escape_html(profile().name.split(" ")[1])}<i class="dot svelte-1uha8ag"></i></span></h1> <p class="lede svelte-1uha8ag"><!--[-->`);
		const each_array = ensure_array_like(profile().intro.split("Autohive"));
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let part = each_array[i];
			if (i) $$renderer.push(`<!--[0--><a href="https://autohive.com" class="svelte-1uha8ag">Autohive</a>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->${escape_html(part)}`);
		}
		$$renderer.push(`<!--]--></p> <div class="cta svelte-1uha8ag"><a class="button primary svelte-1uha8ag" href="#projects">View projects `);
		Icon($$renderer, { name: "arrow" });
		$$renderer.push(`<!----></a> <a class="button ghost svelte-1uha8ag"${attr("href", profile().links.resume)}>Résumé `);
		Icon($$renderer, { name: "external" });
		$$renderer.push(`<!----></a></div></div> <div class="meta svelte-1uha8ag">`);
		Icon($$renderer, {
			name: "github",
			size: 16
		});
		$$renderer.push(`<!---->`);
		ActivityTicker($$renderer, {});
		$$renderer.push(`<!----></div></div></section> <section id="projects" class="section wrap svelte-1uha8ag"><div class="section-head svelte-1uha8ag" data-reveal=""><h2 class="svelte-1uha8ag">Things I’ve built</h2> <a class="all svelte-1uha8ag"${attr("href", profile().links.github)} rel="noopener">More on GitHub `);
		Icon($$renderer, {
			name: "external",
			size: 16
		});
		$$renderer.push(`<!----></a></div> <ul class="grid svelte-1uha8ag"><!--[-->`);
		const each_array_1 = ensure_array_like(projects());
		for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
			let p = each_array_1[i];
			$$renderer.push(`<li data-reveal=""${attr_style(`--delay: ${stringify(i % 3 * 65)}ms`)} class="svelte-1uha8ag">`);
			ProjectCard($$renderer, { p });
			$$renderer.push(`<!----></li>`);
		}
		$$renderer.push(`<!--]--></ul></section> <section id="experience" class="section wrap svelte-1uha8ag"><div class="section-head svelte-1uha8ag" data-reveal=""><h2 class="svelte-1uha8ag">Experience</h2></div> <ol class="jobs svelte-1uha8ag"><!--[-->`);
		const each_array_2 = ensure_array_like(profile().experience);
		for (let $$index_5 = 0, $$length = each_array_2.length; $$index_5 < $$length; $$index_5++) {
			let job = each_array_2[$$index_5];
			$$renderer.push(`<li class="job card svelte-1uha8ag" data-reveal=""${attr_style(`--tone: ${stringify(job.accent ?? "var(--accent)")}`)}>`);
			if (job.cover) $$renderer.push(`<!--[0--><a class="job-cover svelte-1uha8ag"${attr("href", job.url)} rel="noopener" tabindex="-1"${attr("aria-label", job.company)}><img${attr("src", job.cover)}${attr("alt", job.coverAlt ?? "")} width="1200" height="1500" loading="lazy" decoding="async" class="svelte-1uha8ag"/></a>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div class="what svelte-1uha8ag"><div class="top svelte-1uha8ag"><h3 class="svelte-1uha8ag">`);
			if (job.logo) $$renderer.push(`<!--[0--><img class="logo svelte-1uha8ag"${attr("src", job.logo)} alt="" width="36" height="36" loading="lazy"/>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (job.url) $$renderer.push(`<!--[0--><a${attr("href", job.url)} rel="noopener" class="svelte-1uha8ag">${escape_html(job.company)}</a>`);
			else $$renderer.push(`<!--[-1-->${escape_html(job.company)}`);
			$$renderer.push(`<!--]--></h3> <div class="roles svelte-1uha8ag"><!--[-->`);
			const each_array_3 = ensure_array_like(job.roles);
			for (let $$index_2 = 0, $$length = each_array_3.length; $$index_2 < $$length; $$index_2++) {
				let role = each_array_3[$$index_2];
				$$renderer.push(`<p class="svelte-1uha8ag"><b class="svelte-1uha8ag">${escape_html(role.title)}</b><span class="svelte-1uha8ag">${escape_html(span(role))}</span></p>`);
			}
			$$renderer.push(`<!--]--></div></div> <p class="summary svelte-1uha8ag">${escape_html(job.summary)}</p> `);
			if (job.highlights.length) {
				$$renderer.push(`<!--[0--><ul class="svelte-1uha8ag"><!--[-->`);
				const each_array_4 = ensure_array_like(job.highlights);
				for (let $$index_3 = 0, $$length = each_array_4.length; $$index_3 < $$length; $$index_3++) {
					let h = each_array_4[$$index_3];
					$$renderer.push(`<li class="svelte-1uha8ag">${escape_html(h)}</li>`);
				}
				$$renderer.push(`<!--]--></ul>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <ul class="chips svelte-1uha8ag"><!--[-->`);
			const each_array_5 = ensure_array_like(job.stack);
			for (let $$index_4 = 0, $$length = each_array_5.length; $$index_4 < $$length; $$index_4++) {
				let s = each_array_5[$$index_4];
				$$renderer.push(`<li class="chip svelte-1uha8ag">${escape_html(s)}</li>`);
			}
			$$renderer.push(`<!--]--></ul></div></li>`);
		}
		$$renderer.push(`<!--]--></ol></section> <section id="education" class="section wrap svelte-1uha8ag"><div class="section-head svelte-1uha8ag" data-reveal=""><h2 class="svelte-1uha8ag">Education</h2></div> <div class="schools svelte-1uha8ag"><!--[-->`);
		const each_array_6 = ensure_array_like(profile().education);
		for (let i = 0, $$length = each_array_6.length; i < $$length; i++) {
			let ed = each_array_6[i];
			$$renderer.push(`<article class="school card svelte-1uha8ag" data-reveal=""${attr_style(`--delay: ${stringify(i * 80)}ms; --tone: ${stringify(ed.accent ?? "var(--accent)")}`)}>`);
			if (ed.photo) $$renderer.push(`<!--[0--><div${attr_class("photo svelte-1uha8ag", void 0, { "poster": ed.photoLink })}><img${attr("src", ed.photo)}${attr("alt", ed.photoAlt ?? "")} width="720" height="960" loading="lazy" decoding="async" class="svelte-1uha8ag"/></div>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div class="school-body svelte-1uha8ag"><p class="where svelte-1uha8ag">`);
			if (ed.logo) $$renderer.push(`<!--[0--><img class="logo small svelte-1uha8ag"${attr("src", ed.logo)} alt="" width="26" height="26" loading="lazy"/>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--><span class="svelte-1uha8ag">${escape_html(ed.school)}</span><span class="years svelte-1uha8ag">${escape_html(ed.start)} – ${escape_html(ed.end)}</span></p> `);
			if (ed.honours) $$renderer.push(`<!--[0--><p class="honours svelte-1uha8ag">${escape_html(ed.honours)}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <h3 class="svelte-1uha8ag">${escape_html(ed.degree)}</h3> <p class="detail svelte-1uha8ag">${escape_html(ed.detail)}</p> `);
			if (ed.photoLink) {
				$$renderer.push(`<!--[0--><a class="poster-link svelte-1uha8ag"${attr("href", ed.photoLink)} target="_blank" rel="noopener">See the full poster `);
				Icon($$renderer, {
					name: "external",
					size: 15
				});
				$$renderer.push(`<!----></a>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div></article>`);
		}
		$$renderer.push(`<!--]--></div></section> `);
		if (posts().length) {
			$$renderer.push(`<!--[0--><section id="writing" class="section wrap svelte-1uha8ag"><div class="section-head svelte-1uha8ag" data-reveal=""><h2 class="svelte-1uha8ag">Writing</h2></div> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <ul class="posts svelte-1uha8ag" id="post-list" data-reveal="">`);
			const each_array_8 = ensure_array_like(shownPosts());
			if (each_array_8.length !== 0) {
				$$renderer.push("<!--[-->");
				for (let i = 0, $$length = each_array_8.length; i < $$length; i++) {
					let post = each_array_8[i];
					$$renderer.push(`<li class="svelte-1uha8ag"><div class="svelte-1uha8ag">`);
					PostCard($$renderer, { post });
					$$renderer.push(`<!----></div></li>`);
				}
			} else $$renderer.push(`<!--[!--><li class="empty svelte-1uha8ag">No posts match that yet.</li>`);
			$$renderer.push(`<!--]--></ul> `);
			if (posts().length > 3) {
				$$renderer.push(`<!--[0--><button class="all expand svelte-1uha8ag"${attr("aria-expanded", allPosts)} aria-controls="post-list">${escape_html(`Show all ${posts().length} posts`)} `);
				Icon($$renderer, {
					name: "arrow",
					size: 16
				});
				$$renderer.push(`<!----></button>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></section>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		Desk($$renderer, { profile: profile() });
		$$renderer.push(`<!---->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map