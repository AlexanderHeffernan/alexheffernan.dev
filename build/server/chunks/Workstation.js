import { c as stringify, i as ensure_array_like, p as attr } from "./server2.js";
// src/lib/Workstation.svelte
function Workstation($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const keys = [
			[
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				2
			],
			[
				1.5,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1.5
			],
			[
				1.75,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				2.25
			],
			[
				2.25,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1,
				1.75,
				1
			],
			[
				1.25,
				1.25,
				1.25,
				6.25,
				1,
				1,
				1,
				1,
				1
			]
		];
		const syntax = [
			"#f59586",
			"#a3c8ff",
			"#c9a2fd",
			"#f7cd92",
			"#81cbbf"
		];
		$$renderer.push(`<svg viewBox="0 0 1000 800" aria-hidden="true" class="svelte-1hgihs2"><defs><clipPath id="table"><path d="M105 516h788l137 210H-30z"></path></clipPath><linearGradient id="shine" x2=".38" y2="1"><stop stop-color="#fff8d8"></stop><stop offset=".34" stop-color="#ff9858"></stop><stop offset="1" stop-color="#f16355" stop-opacity=".12"></stop></linearGradient><linearGradient id="lid" x2="1" y2=".7"><stop stop-color="var(--silver,#ffe0ac)"></stop><stop offset=".28" stop-color="var(--glint,#c99788)"></stop><stop offset=".72" stop-color="var(--cloud,#877790)"></stop><stop offset="1" stop-color="var(--shadow,#564864)"></stop></linearGradient><radialGradient id="ambient"><stop stop-color="var(--gold,#ffa95f)" stop-opacity=".67"></stop><stop offset="1" stop-color="var(--gold,#ff845a)" stop-opacity="0"></stop></radialGradient><linearGradient id="sill" x2="0" y2="1"><stop stop-color="var(--shadow,#612d47)"></stop><stop offset=".4" stop-color="var(--glint,#e98354)"></stop><stop offset="1" stop-color="var(--zenith,#321c34)"></stop></linearGradient><linearGradient id="wood" x2=".12" y2="1"><stop stop-color="var(--silver,#ffb671)"></stop><stop offset=".45" stop-color="var(--cloud,#ce7059)"></stop><stop offset="1" stop-color="var(--zenith,#71334b)"></stop></linearGradient><linearGradient id="metal"><stop stop-color="var(--glint,#e98a5c)"></stop><stop offset=".07" stop-color="var(--shadow,#522d41)"></stop><stop offset=".36" stop-color="#211833"></stop><stop offset=".8" stop-color="#0b0b1d"></stop><stop offset=".98" stop-color="var(--cloud,#98404c)"></stop></linearGradient><linearGradient id="display" x2="1" y2=".18"><stop stop-color="#2e1c36"></stop><stop offset=".35" stop-color="#121225"></stop><stop offset=".84" stop-color="#18152a"></stop><stop offset="1" stop-color="#392039"></stop></linearGradient><linearGradient id="paper"><stop stop-color="var(--glint,#ea9461)"></stop><stop offset=".4" stop-color="var(--silver,#ffdfaa)"></stop><stop offset=".495" stop-color="var(--cloud,#b95c45)"></stop><stop offset=".51" stop-color="var(--glint,#ea9768)"></stop><stop offset=".72" stop-color="var(--silver,#ffdda5)"></stop><stop offset="1" stop-color="var(--glint,#df905a)"></stop></linearGradient><radialGradient id="mouse" cx=".29" cy=".23" r=".89"><stop stop-color="#865068"></stop><stop offset=".35" stop-color="#43304b"></stop><stop offset=".78" stop-color="#1c182e"></stop><stop offset="1" stop-color="#0a0918"></stop></radialGradient><pattern id="grain" width="190" height="22" patternUnits="userSpaceOnUse"><path stroke="#512135" fill="none" d="M0 4q17-2 69 0t121 0M0 17q74-2 91 0t99 0M15 9h58m24 3h54m-89 8h61"></path></pattern><pattern id="shutter" width="72" height="22" patternUnits="userSpaceOnUse"><path fill="#331d35" d="M0 0h72v21H0z"></path><path stroke="#86404c" d="M0 2h72"></path></pattern><g id="leaf"><path d="M0 0Q-23-41 5-74Q29-36 0 0"></path><path fill="url(#shine)" d="M0 0Q-23-41 5-74Q-17-38 0 0M0 0L3-52 2-6Z"></path></g></defs><path fill="#1a122a" fill-rule="evenodd" d="M0 0h1000v800H0zM107 61h791v372H107z"></path><path fill="url(#shutter)" d="M0 58h72v411H0zm928 0h72v411h-72z"></path><path fill="url(#sill)" d="M105 433h794l70 37H35z"></path><path stroke="#25132b" stroke-width="19" d="M93 60v391m216-391v380M660 60v380M911 60v391M95 132h813"></path><path stroke="var(--gold,#ffae68)" stroke-width="3" d="M105 61v372h795V61M320 68v364M649 68v364M105 143h190m25 0h329m25 0h225" fill="none"></path><path stroke="#a54c48" stroke-width="4" d="M79 33v414M297 54v379M672 56v377M924 53v394"></path><ellipse cx="486" cy="342" rx="268" ry="164" fill="url(#ambient)"></ellipse></svg><svg data-depth="1" viewBox="0 0 1000 800" aria-hidden="true" style="transform-origin: 50% 62.5%" class="svelte-1hgihs2"><g clip-path="url(#table)"><path fill="url(#wood)" d="M0 516h1000v210H0z"></path><path fill="var(--shadow,#52203e)" opacity=".69" d="M0 516h1000v210H0z"></path><g style="filter:blur(3px)"><path fill="var(--gold,#ffbd77)" opacity=".8" d="M86 515h212L0 709v-92zm242 0h63L78 726H0zm93 0h53L252 726H123zm194 0h68l136 211H691zm90 0h98l197 211H870z"></path><path fill="#4e1e36" opacity=".62" d="M25 642l346-44-13 11-358 54zm654-65 301-32v12l-290 31zM109 568l240 11-93 53-256-6zm640-4 82 28 108 127-96 3z"></path></g><path fill="url(#grain)" opacity=".37" d="M0 516h1000v210H0z"></path><ellipse cx="490" cy="517" rx="430" ry="101" fill="url(#ambient)"></ellipse></g><path fill="var(--shadow,#361932)" d="M0 725h1000v27H0z"></path><path stroke="var(--glint,#d07155)" stroke-width="3" d="M0 726h1000"></path><path fill="#411a34" opacity=".54" style="filter:blur(6px)" d="M95 600l86-59 180 4-99 62zm292-21 155-51 131 35-60 36zm362-26 98 21 81 114-113-20z"></path><path fill="#161122" d="M115 562l28-29h190v30l-13 34h-9v-29H124v27h-9zM318 564l9-17v15l-9 23z" fill-rule="evenodd"></path><path fill="url(#wood)" d="M143 533h190l-13 26-205 3z"></path><path stroke="var(--glint,#f69f64)" d="M115 562l205-3 13-26" fill="none"></path><path fill="#130e21" d="M219 481h19v57l50 4-2 6-114 3 3-6 44-6zM525 488h18v40l81 16v5l-91-13-88 13v-5l80-16z"></path><path stroke="#b96652" fill="none" d="M238 505v33l50 4M525 496v32l-80 16"></path><g transform="translate(110 366) skewY(-2)"><rect width="214" height="134" rx="6" fill="#0a0918"></rect><rect x="6" y="6" width="202" height="119" rx="3" fill="url(#display)"></rect><path stroke="var(--silver,#e99172)" opacity=".65" fill="none" d="M1 120V6Q1 0 7 0H209"></path><path stroke="#51425a" d="M57 7v116"></path><!--[-->`);
		const each_array = ensure_array_like([
			"#fc6b58",
			"#f5c25b",
			"#70c299"
		]);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let colour = each_array[i];
			$$renderer.push(`<circle${attr("cx", 14 + i * 6)} cy="13" r="1.8"${attr("fill", colour)}></circle>`);
		}
		$$renderer.push(`<!--]--><!--[-->`);
		const each_array_1 = ensure_array_like(Array(6));
		for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
			each_array_1[i];
			$$renderer.push(`<path stroke="#917e98" stroke-width="1.4"${attr("d", `M14 ${stringify(28 + i * 10)}h3m5 0h${stringify(11 + i * 7 % 19)}`)}></path>`);
		}
		$$renderer.push(`<!--]--><rect x="85" y="24" width="112" height="14" rx="6" fill="#523554"></rect><g stroke-width="2.3" stroke-linecap="round"><path stroke="#dac4cb" stroke-dasharray="12 5 21 4 7 4" d="M95 31h88M83 52h104m-104 6h58"></path><path stroke="#fb966f" d="M83 69h14m6 0h20M83 87h7"></path><path stroke="#96b8eb" d="M94 75h22m6 0h13m7 0h33M94 81h9m5 0h25"></path></g><circle cx="72" cy="52" r="4" fill="#ff995a"></circle><rect x="67" y="101" width="130" height="15" rx="7" fill="#302943"></rect><circle cx="188" cy="108" r="4" fill="#809edd"></circle><path stroke="#fff" fill="none" d="M188 111v-5m-2 2 2-2 2 2M75 105v7"></path></g><path fill="#090919" d="M333 354q0-6 6-7 192-16 390 1 6 0 6 6v151q0 8-7 7-192-28-389-3-6 1-6-6z"></path><path fill="none" stroke="var(--silver,#ef9b78)" stroke-width="1.5" opacity=".6" d="M334 402v-48q0-6 6-6 192-16 389 1 5 0 5 6v55"></path><path fill="url(#display)" d="M340 354q194-16 388 1v148q-192-27-388-3z"></path><path fill="none" stroke="#473650" d="M340 366q185-16 388 1M400 360v130m148-130v128m133-126v132"></path><!--[-->`);
		const each_array_2 = ensure_array_like(Array(19));
		for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
			each_array_2[i];
			$$renderer.push(`<path stroke="#988199" stroke-width="1.6" stroke-dasharray="2 1 6 1 9 1"${attr("d", `M${stringify(354 + i % 3 * 3)} ${stringify(377 + i * 6)}h${stringify(10 + i * 17 % 24)}M688 ${stringify(377 + i * 6)}h${stringify(9 + i * 11 % 26)}`)}></path><circle cx="348"${attr("cy", 377 + i * 6)} r="1.6"${attr("fill", i % 3 ? "#62a5b7" : "#ff815c")}></circle>`);
		}
		$$renderer.push(`<!--]--><!--[-->`);
		const each_array_3 = ensure_array_like([[
			0,
			0,
			-1,
			0,
			1,
			2,
			2,
			1,
			0,
			-1,
			0,
			1,
			1,
			2,
			3,
			2,
			1,
			0
		], [
			0,
			1,
			1,
			0,
			-1,
			0,
			1,
			2,
			3,
			2,
			1,
			1,
			2,
			1,
			0,
			-1,
			0,
			1,
			0
		]]);
		for (let col = 0, $$length = each_array_3.length; col < $$length; col++) {
			let lines = each_array_3[col];
			$$renderer.push(`<g${attr("transform", `translate(${stringify(405 + col * 147)} 0)`)} stroke-linecap="round" stroke-width="2.3"><path d="M12 355h36" stroke="#c8a199"></path><circle cx="5" cy="355" r="2" fill="#ff7848"></circle><!--[-->`);
			const each_array_4 = ensure_array_like(lines);
			for (let i = 0, $$length = each_array_4.length; i < $$length; i++) {
				let indent = each_array_4[i];
				$$renderer.push(`<path stroke="#564b71"${attr("d", `M2 ${stringify(369 + i * 6)}h2`)}></path>`);
				if (indent >= 0) {
					$$renderer.push("<!--[0-->");
					const n = i + col * 7;
					const x = 12 + indent * 8;
					const w = 5 + n * 13 % 21;
					$$renderer.push(`<path${attr("stroke", syntax[n % 5])}${attr("d", `M${stringify(x)} ${stringify(369 + i * 6)}h${stringify(w)}`)}></path>`);
					if (lines[i - 1] <= indent || i === 0) $$renderer.push(`<!--[0--><path${attr("stroke", syntax[(n + 2) % 5])} stroke-dasharray="13 5 6 5 20 4"${attr("d", `M${stringify(x + w + 5)} ${stringify(369 + i * 6)}h${stringify(21 + n * 17 % 34)}`)}></path>`);
					else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]-->`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]-->`);
			}
			$$renderer.push(`<!--]--></g>`);
		}
		$$renderer.push(`<!--]--><path fill="#110f20" stroke="#52293b" stroke-width="3" d="M331 596h371q9 0 12 8l51 102q4 11-10 11H262q-14 0-6-12l62-101q4-8 13-8"></path><path stroke="#705060" stroke-width="1" stroke-dasharray="2 3" fill="none" d="M331 601h375l53 110H259z"></path><g transform="translate(0 7) translate(530 550) scale(.94 .85) translate(-530 -550)"><path fill="#281328" d="M462 548h135l31 69-193 1z"></path><path fill="#b37457" d="M439 608l89 1 93-2v7l-93 1-89-1z"></path><path fill="url(#paper)" d="M467 548q32-6 65 0 27-6 62 0l27 62q-53-8-92 2-39-10-88 0z"></path><g fill="none" stroke="#753744" stroke-width="1.25" stroke-linecap="round" opacity=".78"><!--[-->`);
		const each_array_5 = ensure_array_like([
			47,
			42,
			49,
			27,
			0,
			53,
			58,
			35
		]);
		for (let i = 0, $$length = each_array_5.length; i < $$length; i++) {
			let w = each_array_5[i];
			$$renderer.push(`<path stroke-dasharray="9 3 4 2 11 4"${attr("stroke-dashoffset", i * 7)}${attr("d", `M${stringify(474 - i * 2.7)} ${stringify(555 + i * 6)}q${stringify(w * .48)} -4 ${stringify(w)} 0`)}></path>`);
		}
		$$renderer.push(`<!--]--><!--[-->`);
		const each_array_6 = ensure_array_like([
			31,
			0,
			49,
			51,
			29
		]);
		for (let i = 0, $$length = each_array_6.length; i < $$length; i++) {
			let w = each_array_6[i];
			$$renderer.push(`<path stroke-dasharray="5 2 12 3 8 3"${attr("stroke-dashoffset", i * 4)}${attr("d", `M${stringify(541 + i)} ${stringify(555 + i * 6)}q${stringify(w * .45)} -4 ${stringify(w)} -1`)}></path>`);
		}
		$$renderer.push(`<!--]--></g><path fill="#8b3739" d="M526 612l-4 13 5-3 4 3 1-13z"></path></g><g transform="translate(632 552) rotate(-47)"><rect width="5" height="58" rx="2" fill="#1a1020"></rect><path d="M1 3v48m1-43h3M1 53h3" stroke="#ffa567"></path></g><path fill="#050613" d="M367 624h201l6 65q0 6-7 6H348q-7 0-4-9z"></path><!--[-->`);
		const each_array_7 = ensure_array_like(keys);
		for (let i = 0, $$length = each_array_7.length; i < $$length; i++) {
			let row = each_array_7[i];
			$$renderer.push(`<g${attr("transform", `translate(${stringify(370 - i * 4)} ${stringify(624 + i * 12)}) scale(${stringify(1 + i * .028)} 1)`)}><!--[-->`);
			const each_array_8 = ensure_array_like(row);
			for (let j = 0, $$length = each_array_8.length; j < $$length; j++) {
				let width = each_array_8[j];
				const unit = row.slice(0, j).reduce((sum, k) => sum + k, 0);
				const dark = width > 1 && width < 5 || unit >= 13 || i === 4 && unit >= 10;
				$$renderer.push(`<g${attr("transform", `translate(${stringify(unit * 13)} 0)`)}><rect y="2"${attr("width", width * 13 - 1)} height="10" rx="2"${attr("fill", dark ? "#30233a" : "var(--cloud,#a36559)")}></rect><rect${attr("width", width * 13 - 1)} height="8" rx="2"${attr("fill", i + j === 0 ? "#ff7540" : dark ? "#534359" : "var(--silver,#ffdeae)")}></rect><path stroke="var(--light,#fff1bb)" opacity=".64"${attr("d", `M2 1h${stringify(width * 13 - 5)}`)}></path>`);
				if (width < 5 && (i * 5 + j * 3) % 4) $$renderer.push(`<!--[0--><path${attr("stroke", dark ? "#ffc69266" : "#59364255")} stroke-width="1.3" stroke-linecap="round"${attr("d", `M${stringify(width * 6.5 - 1.6)} 4.6h${stringify(width > 1 ? 4.4 : 3.2)}`)}></path>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></g>`);
			}
			$$renderer.push(`<!--]--></g>`);
		}
		$$renderer.push(`<!--]--><g transform="translate(641 654) rotate(-11)"><ellipse cx="4" cy="16" rx="27" ry="18" fill="#060616"></ellipse><path fill="#08081a" stroke="#3c2c45" d="M-21-9Q-21-28 0-28T21-9V9C21 38-21 38-21 9Z"></path><path fill="url(#mouse)" d="M-20-10C-20-34 19-36 20-11L21 4C23 31-23 31-21 4Z"></path><path stroke="var(--silver,#ffbd89)" stroke-width="1.2" fill="none" d="M-20 0Q-23-29 0-29"></path><path stroke="#110e21" d="M0-29V-5"></path><rect x="-3" y="-22" width="6" height="13" rx="3" fill="#100e20"></rect><rect x="-1.7" y="-21" width="3.4" height="10" rx="1.7" fill="#b38a8a"></rect></g><path fill="#30172c" opacity=".68" d="M743 553l84 32-66 16-66-31z" style="filter:blur(4px)"></path><path fill="#0d0c18" d="M733 564l23-7 76 31v4l-27 6-72-30z"></path><path fill="#493547" d="M733 564l23-7 76 31-27 6z"></path><g transform="translate(745 434) skewY(22)"><rect x="6" y="-5" width="77" height="129" rx="5" fill="url(#metal)"></rect><rect x="3" y="-2" width="76" height="129" rx="5" fill="#251c34"></rect><rect width="77" height="129" rx="5" fill="url(#lid)" stroke="var(--silver,#ffce94)" stroke-width=".9"></rect><g fill="var(--shadow,#564864)" opacity=".85" transform="translate(39 62) scale(.78)"><path d="M0-6.5C-3.2-9-9.2-8.6-11-3.6-12.8 1.6-10 9.6-6.2 12-4.4 13.2-2.6 12.6 0 11.8 2.6 12.6 4.4 13.2 6.2 12 8.6 10.4 10.4 6.6 11.2 3.6 8 2.4 6.4-1.6 9.4-5.6 7.6-8.2 3-8.8 0-6.5Z"></path><path d="M.6-8.4C.4-11.8 2.8-14.4 6-14.8 6.2-11.4 3.8-8.8.6-8.4Z"></path></g><path stroke="#211b2b" stroke-width="2" stroke-linecap="round" d="M81 13v10m0 6v6m0 5v6"></path></g><path fill="#100f1e" d="M740 565l9-24q1-3 5-2l54 22q4 1 3 6l-5 26z"></path><path fill="#302635" d="M738 565l9-21q1-3 4-2l52 21q3 1 2 5l-7 22z"></path><path fill="none" stroke="#986756" d="M738 565l9-21q1-3 4-2l52 21M734 565l71 29 22-5"></path><path fill="url(#metal)" d="M836 475q0-6 11-12v-25h29v25q11 6 11 12v119q-25 12-51 0z"></path><path fill="none" stroke="#1c1020" stroke-width="7" d="M850 440q10-39 24 0"></path><rect x="843" y="437" width="37" height="20" rx="5" fill="url(#metal)"></rect><path fill="none" stroke="var(--silver,#ed9868)" d="M844 453q17 4 35 0M839 479v100M850 437q6-21 15-18"></path><ellipse cx="889" cy="666" rx="46" ry="15" fill="var(--shadow,#402030)" stroke="var(--glint,#d38552)" stroke-width="4"></ellipse><path fill="url(#metal)" d="M852 563h74l-5 102q-31 17-64 0z"></path><ellipse cx="889" cy="563" rx="35" ry="9" fill="#24172b" stroke="url(#paper)" stroke-width="4"></ellipse><path fill="none" stroke="var(--glint,#ce7b61)" d="M855 574q34 15 68 0m-65 82q32 12 62 0"></path><ellipse cx="97" cy="609" rx="62" ry="13" fill="#26112d" opacity=".7" style="filter:blur(4px)"></ellipse><g transform="translate(94 548) scale(.88)"><!--[-->`);
		const each_array_9 = ensure_array_like(Array(14));
		for (let i = 0, $$length = each_array_9.length; i < $$length; i++) {
			each_array_9[i];
			$$renderer.push(`<use href="#leaf"${attr("transform", `rotate(${stringify(i * 47 % 182 - 91)}) scale(${stringify(.98 - i * .041)})`)}${attr("fill", [
				"#281936",
				"#3a2944",
				"#191830"
			][i % 3])}></use>`);
		}
		$$renderer.push(`<!--]--><path fill="url(#metal)" d="M-37-3q37 12 74 0l-9 66q-28 11-56 0z"></path></g></svg>`);
	});
}
export { Workstation as default };

//# sourceMappingURL=Workstation.js.map