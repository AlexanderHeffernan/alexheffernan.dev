<defs>
	<linearGradient id="curtain-wall" x2=".2" y2="1">
		<stop stop-color="var(--glint,#ffad81)"/><stop offset=".21" stop-color="var(--cloud,#ba606e)"/>
		<stop offset=".52" stop-color="#553867"/><stop offset="1" stop-color="#241937"/>
	</linearGradient>
	<linearGradient id="city-shade" x2="0" y2="1">
		<stop stop-color="#171332" stop-opacity="0"/><stop offset="1" stop-color="#17132e"/>
	</linearGradient>
	<pattern id="mullions" patternUnits="userSpaceOnUse" width="5" height="5">
		<path d="M.6 0v5M0 1h5" stroke="#261b42" stroke-width="1.25"/>
	</pattern>
	<pattern id="ribbons" patternUnits="userSpaceOnUse" width="40" height="24">
		<path stroke="#37274b" stroke-width="2.6" d="M0 2H40M0 8H40M0 14H40M0 20H40"/>
		<path stroke="#ffca87" stroke-width="1.6" d="M3 2h7m1 0h3m14 6h5M18 14h4m1 0h12M5 20h4"/>
		<path stroke="#251c40" stroke-width="1.2" d="M1 0v24M20 0v24"/>
	</pattern>
	<pattern id="quayside" patternUnits="userSpaceOnUse" width="83" height="36">
		<path fill="#573358" d="M0 36V12h13v-2h22v6h9V6h10v4h12v9h17v17z"/>
		<path fill="var(--rim,#d87d74)" d="M0 12h13v1H0zm15-2h20v1H15zm29-4h10v1H44zm10 4h12v5H54zm12 9h17v1H66z"/>
		<path stroke="#342344" stroke-width="2" stroke-dasharray="4 1" d="M1 16h32M1 20h32m3 0h7m2-9h8m-8 4h8m3 4h9m2 4h16M0 26h83"/>
		<path stroke="#ffc77d" stroke-width="1.5" d="M1 16h4m1 0h4m10 4h8m18-5h4m18 8h3m1 0h4"/>
	</pattern>
</defs>

<!-- Low sheds between the high-rises leave the ferry channel open. -->
<path fill="#472b51" d="M0 443L236 429L391 437L469 446L591 433L757 411L1000 440V538H0Z"/>
<rect x="130" y="432" width="666" height="36" fill="url(#quayside)"/>
<path fill="var(--rim,#e28a73)" d="M208 435l13-7h41l10 7-43-4zm182 9 11-6h35l7 5-39-2zm115 1 13-6h46l10 5-54-2z"/>

<!-- Recessed windows, rooftop plant and a narrow return facing away from the sun. -->
{#each [[156,396,40],[212,423,24],[247,404,36],[292,427,32],[385,415,25],[422,448,42],[492,432,31],[551,422,42],[608,405,25],[660,426,46],[769,408,27],[823,396,42]] as [x,y,w], i}
	<g transform="translate({x} {y}) scale({x < 480 ? 1 : -1} 1)">
		<path fill="#261c3c" d="M-10 4 0 0V108H-10Z"/>
		<path fill={i%3 ? '#815072' : 'url(#curtain-wall)'} d="M0 0h{w}v108H0z"/>
		<rect x="1" y="3" width={w-2} height="102" fill={i%3 ? 'url(#ribbons)' : 'url(#mullions)'}/>
		<path fill="var(--glint,#f7a279)" d="M-10 4 0 0h{w}l-7 2H0z"/>
		{#if i%3 === 0}
			<path fill="#39244a" d="M2 0v-7h12v7zm14 0v-4h8v4z"/><path fill="var(--rim,#e38774)" d="M11-7h3v7h-3zm10 3h3v4h-3z"/>
		{/if}
	</g>
{/each}

<!-- Faceted crown and paired vertical fins on the Terrace. -->
<g transform="translate(316 361)">
	<path fill="#1c1837" d="M0 145V29l8-4V12l14-7h23l12 7v13l8 5v115z"/>
	<path fill="#473058" d="M14 12l10-9h17l11 9z"/>
	<path fill="var(--glint,#ffaf7b)" d="M24 3h17l11 9h-3L40 5H24zM8 12l13-4h24l12 4-12-2H21z"/>
	<path stroke="#382446" stroke-width="1.6" d="M33 3v-18m-5 18v-7"/><circle cx="33" cy="-15" r="1.35" fill="#ff7856"/>
	<path fill="url(#curtain-wall)" d="M19 13h26v114H19z"/>
	<path fill="url(#mullions)" d="M20 12h25v115H20z"/>
	<path fill="#ffce88" d="M21 18h8v2h-8zm10 0h3v2h-3zm5 0h8v2h-8zm-15 25h3v2h-3zm10-5h8v2h-8zm5 20h3v2h-3zm-10 5h8v2h-8zm15 10h3v2h-3z"/>
	<path fill="#533461" d="M9 13l9-2v104l-9 4zM46 11l10 3v101l-10-1z"/>
	<path fill="url(#ribbons)" d="M9 14h8v96H9zm38 0h9v96h-9z"/>
	<path fill="#2b1d41" d="M0 29l11-4v96H0zm52-4 13 5v94H52z"/>
	<path fill="var(--rim,#db7867)" d="M44 10l3 1v96h-3zm8 15 13 5v2l-10-3v76h-3zM0 29l11-4v2L0 31z"/>
	<path fill="var(--silver,#ffcd8d)" d="M18 11h1v52h-1zm27 0h1v77h-1zM12 23h40v1H12zm51 8 2 1v55h-2z"/>
	<path stroke="#a26974" stroke-dasharray="2 4" stroke-width="3" d="M6 34v61m53-61v52"/>
	<path fill="#231836" d="M-8 70l15-5h9v60H-8zm56-17h12l12 5v72H48z"/>
	<path fill="url(#ribbons)" d="M49 55h10v66H49zM7 67h8v54H7z"/>
</g>

<!-- Angled glass front, with a broken reflection of the skyline across the bay. -->
<g transform="translate(685 377)">
	<path fill="#241939" d="M0 18 42 4 66 15v110H0z"/>
	<path fill="#463055" d="M7 16V8l28-8v11z"/>
	<path fill="var(--rim,#ff986a)" d="M7 8 35 0v2L7 10z"/>
	<g transform="translate(0 18) skewY(-18.435)">
		<path fill="url(#curtain-wall)" d="M0 0h42v110H0z"/>
		<path fill="#271d47" opacity=".65" d="M0 31l10 3v10l6 2v-5l9 4v-9l6 1v-8l11 3v76H0z"/>
		<path fill="url(#mullions)" d="M0 0h41v108H0z"/>
		<path fill="var(--silver,#ffcc91)" d="M0 0h42v2H0zm2 4h1v67H2zm38-3h2v84h-2z"/>
		<path stroke="#ffbf76" stroke-width="2" d="M6 19h3m2 0h8m7 10h4m1 0h3M6 44h8m7 10h3m2 0h8M11 69h3"/>
	</g>
	<path stroke="#50365c" stroke-width="2" d="M46 10v90m5-88v88m5-86v86m5-84v84"/>
	<path fill="var(--rim,#ed9579)" d="M42 4l24 11v2L42 6z"/>
</g>
<path fill="url(#city-shade)" d="M115 411h785v88H115z"/>
<path fill="#251c3c" d="M213 487v-23h28v-9h45v-14h23v53zm179 11v-44h31v11h53v34zm232-13v-43h44v-9h24v50zm91-4v-28h42v-11h27v42z"/>
<path fill="url(#ribbons)" opacity=".7" d="M244 458h39v24h-39zm152 0h24v30h-24zm232-12h38v30h-38zm91 10h36v18h-36z"/>
