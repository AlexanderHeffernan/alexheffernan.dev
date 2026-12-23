<script lang="ts">
	// The bridge and carriage share one vanishing point. Distances are measured along the deck.
	const rails = [.35, .392, .406, .46];
	const posts = [148,163,181,203,230,263,304,356,423,511,631,804,1050];
</script>

{#snippet fence(slope: number)}
	<g transform="translate(175 430)" fill="url(#posts)">
		{#each posts as x}
			<path d="M{x*.992} {x*(slope-.094)}h{x*.016}v{x*.1}h{-x*.016}z"/>
		{/each}
		{#each [slope-.09,slope-.049,slope-.008] as m}
			<path fill="#aa6662" d="M145 {145*m}L840 {840*m}v10L145 {145*m+1.7}Z"/>
			<path fill="var(--bridge,#ffca90)" d="M145 {145*m}L840 {840*m}v5L145 {145*m+.86}Z"/>
		{/each}
	</g>
{/snippet}

<defs>
	<linearGradient id="posts"><stop stop-color="#84465a"/><stop offset=".4" stop-color="var(--bridge,#ffce9a)"/><stop offset="1" stop-color="#ce7f67"/></linearGradient>
	<linearGradient id="coach" x2="0" y2="1"><stop stop-color="#ff6941"/><stop offset=".55" stop-color="#cc1832"/><stop offset="1" stop-color="#620f32"/></linearGradient>
	<linearGradient id="enamel" x2=".3" y2="1"><stop stop-color="#ff6540"/><stop offset=".38" stop-color="#ee2833"/><stop offset="1" stop-color="#940e34"/></linearGradient>
	<linearGradient id="cab" x2=".25" y2="1"><stop stop-color="#402042"/><stop offset=".5" stop-color="#a8454f"/><stop offset="1" stop-color="#ffac59"/></linearGradient>
	<linearGradient id="roof" x2="1" y2=".15"><stop stop-color="#ffe4ac"/><stop offset=".6" stop-color="#f4835c"/><stop offset="1" stop-color="#aa2844"/></linearGradient>
	<radialGradient id="lamp"><stop stop-color="#fff"/><stop offset=".23" stop-color="#fff9ad"/><stop offset="1" stop-color="#ff7c28" stop-opacity="0"/></radialGradient>
	<g id="rider">
		<path d="M-13 24l1-10q1-5 9-6V4q-4-2-4-8c0-9 13-10 14-1l-1 2 2 3-2 1-1 4H2v3q9 1 10 8l2 8Z"/>
		<path fill="none" stroke="#ffae66" stroke-width=".8" d="M-7-5q3-8 11-5M-11 13l7-4"/>
	</g>
	<g id="bun"><use href="#rider"/><circle cx="-5" cy="-10" r="4"/><path d="M-5-7Q-6 4-12 11L0 9Z"/></g>
	<clipPath id="windscreen"><path d="M608 476l48-4 2 64-49 6zm58-5 51-5 3 62-52 7z"/></clipPath>
</defs>
<g transform="translate(175 430)">
	<path fill="#453049" d="M145 42L840 243V530L145 91Z"/>
	<path fill="#110e22" d="M145 48L840 278V417L145 72Z"/>
	{#each Array(33) as _,i}
		{@const d = 150*1.055**i}
		<path fill="#583349" d="M{d*.9} {d*.443}l{d*.25} {-d*.059}v{d*.013}l{-d*.25} {d*.063}z"/>
	{/each}
	{#each rails as slope,i}
		<path fill={i===0 || i===3?'var(--glint,#dc8967)':'var(--ridge,#965064)'} d="M145 {145*slope}L840 {840*slope}v6L145 {145*slope+1}Z"/>
	{/each}
</g>
{@render fence(.29)}
<g class="car">
	<path fill="#130d20" d="M405 519l295 32 26 68-121 20-200-98z"/>
	<path fill="#09091a" d="M399 536l217 106 135-22-246-78z" opacity=".8"/>
	<path fill="#841033" d="M403 448l208 17v154l-208-85z"/>
	<path fill="url(#roof)" d="M399 444l82-7 243 10-115 24-210-11z"/>
	<path fill="var(--silver,#ffd48b)" d="M405 444l75-9 204 8 34 5-229-6-83 8z"/>
	<path fill="#b82a39" d="M414 447l68-7 199 6-80 11z"/>
	<path fill="#741933" d="M470 445l38-3 130 5-39 6z"/>
	<path fill="#e85c45" d="M470 443l38-3 130 5-39 5z"/>
	<path stroke="var(--glint,#ffb476)" d="M479 443l120 5"/>
	<path fill="var(--silver,#ffda99)" d="M407 447l187 10v11l-187-10z"/>
	<path fill="#2b1830" d="M402 459l204 11v79l-204-52z"/>
	{#each Array(9) as _,i}
		{@const x = i*14+i*i*.85}
		{@const w = 11+i*1.63}
		{@const pane = `M0 0l${w} ${w*.055}v${34+x*.19+w*.19}L0 ${34+x*.19}z`}
		<g transform="translate({405+x} {462+x*.057})">
			<clipPath id="pane-{i}"><path d={pane}/></clipPath>
			<g clip-path="url(#pane-{i})">
				<path fill="url(#cab)" d={pane}/>
				<path fill="#fff2ac" d="M0 4l{w} 1v2L0 6z"/>
				<path fill="#451c36" d="M0 9H30v2H0zm3 0h1v57H3z"/>
				{#if [1,2,4,7,8].includes(i)}
					<use href={i===2||i===7?'#bun':'#rider'} transform="translate({w*.54} {26+x*.116+i%3*2}) scale({i%2?-1:1} 1) scale({.51+i*.061})" fill="#341b34"/>
				{/if}
				<path fill="#ffdd9a" opacity=".32" d="M-3 8h{w+4}L-3 48zm5 46L30 10v8z"/>
			</g>
			<path stroke="#ff7756" d="M-2 0v{35+x*.19}"/>
		</g>
	{/each}
	<path fill="#e72f36" d="M403 498l206 51v63l-206-80z"/>
	<path fill="url(#coach)" d="M403 505l196 53v49l-196-77z"/>
	<path fill="#591132" opacity=".65" d="M405 520l188 57v26l-188-74z"/>
	<path stroke="#f55040" fill="none" d="M410 506v21l48 17v-24zm65 19v26l31 11v-29zm46 13v30l36 14v-34zm51 14v36l18 7v-38z"/>
	<path fill="#ff9258" d="M403 499l203 50v3l-203-51zM407 529l195 76v3l-195-77z"/>
	<path fill="#4a1732" d="M467 463h2v90l-2-1zm44 2h2v105l-2-1zm54 3h2v123l-2-1z"/>
	<path fill="url(#enamel)" stroke="#fa6044" stroke-width="2" d="M596 469q1-12 12-14l106-9q12-1 14 12l6 132q0 9-11 11l-115 18q-10 1-10-10z"/>
	<path fill="#361629" d="M603 478q0-6 6-7l106-10q7 0 7 6l3 66-120 14z"/>
	<path fill="url(#cab)" d="M608 476l48-4 2 64-49 6zm58-5 51-5 3 62-52 7z"/>
	<path fill="#ffcd83" d="M610 479l45-4v5l-45 6zm58-5 48-5v5l-48 5z"/>
	<path fill="#ffcd91" opacity=".45" d="M610 516l36-34 8-1-44 48zm59-5 34-35 11-1-45 49z"/>
	<g clip-path="url(#windscreen)" fill="#34182f">
		<use href="#bun" transform="translate(639 518) scale(-.9 .9)"/>
		<use href="#rider" transform="translate(690 510) scale(.99)"/>
		<path d="M606 538l117-12v35H606z"/>
		<path stroke="#ffc276" opacity=".55" d="M607 538l117-12"/>
	</g>
	<path fill="none" stroke="#25142e" stroke-width="2" d="M605 495l116-11M615 541l7-23m-2-10 5 21M711 529l2-24m-4-9 6 20"/>
	<path fill="none" stroke="#ff7750" stroke-width="2" d="M602 547l124-14 1 59-123 20z"/>
	<path fill="#86142d" d="M607 588q54-23 118-35v37l-118 19z" opacity=".45"/>
	<path fill="none" stroke="var(--silver,#ffc374)" d="M602 466q2-8 10-8l97-9M602 548l122-14"/>
	<circle cx="663" cy="552" r="8" fill="#571731"/><circle cx="663" cy="552" r="18" fill="url(#lamp)"/>
	<path fill="#191129" d="M598 622l133-22v12l-129 24z"/>
	{#each [617,710] as x}<circle cx={x} cy={x===617?626:610} r="12" fill="url(#lamp)"/>{/each}
</g>
{@render fence(.59)}

<style>
	:global(html.night) .car { --silver: #ffd1a1; --glint: #f57959; }
	.car { transform-origin: 175px 430px; animation: ride 20s -8s linear infinite alternate; }
	/* Drive the rails at one steady ground speed: size is 1/distance, so the frames below come from distance
	   along the track (made by .amp/in/orb-backup/ride.py). Past the brow the track drops away, so the car sinks
	   behind the hill; at the near end it runs out of the frame. It only starts and stops out of view. */
	@keyframes ride {
		0% { transform: translateY(43.3px) scale(0.3175); }
		3% { transform: translateY(43.3px) scale(0.3175); }
		4% { transform: translateY(43.1px) scale(0.3177); }
		5% { transform: translateY(42.6px) scale(0.3182); }
		6% { transform: translateY(41.7px) scale(0.3192); }
		7% { transform: translateY(40.5px) scale(0.3205); }
		8% { transform: translateY(39.0px) scale(0.3223); }
		9% { transform: translateY(37.2px) scale(0.3245); }
		10% { transform: translateY(35.1px) scale(0.3271); }
		11% { transform: translateY(32.7px) scale(0.3302); }
		12% { transform: translateY(30.2px) scale(0.3337); }
		13% { transform: translateY(27.6px) scale(0.3375); }
		14% { transform: translateY(25.1px) scale(0.3414); }
		15% { transform: translateY(22.8px) scale(0.3454); }
		16% { transform: translateY(20.6px) scale(0.3495); }
		17% { transform: translateY(18.5px) scale(0.3536); }
		18% { transform: translateY(16.5px) scale(0.3579); }
		19% { transform: translateY(14.6px) scale(0.3623); }
		20% { transform: translateY(12.8px) scale(0.3667); }
		21% { transform: translateY(11.2px) scale(0.3713); }
		22% { transform: translateY(9.6px) scale(0.3760); }
		23% { transform: translateY(8.2px) scale(0.3809); }
		24% { transform: translateY(6.9px) scale(0.3858); }
		25% { transform: translateY(5.7px) scale(0.3909); }
		26% { transform: translateY(4.6px) scale(0.3961); }
		27% { transform: translateY(3.6px) scale(0.4015); }
		28% { transform: translateY(2.8px) scale(0.4070); }
		29% { transform: translateY(2.0px) scale(0.4127); }
		30% { transform: translateY(1.4px) scale(0.4185); }
		31% { transform: translateY(0.9px) scale(0.4245); }
		32% { transform: translateY(0.5px) scale(0.4307); }
		33% { transform: translateY(0.2px) scale(0.4370); }
		34% { transform: translateY(0.1px) scale(0.4435); }
		35% { transform: scale(0.4503); }
		36% { transform: scale(0.4572); }
		37% { transform: scale(0.4644); }
		38% { transform: scale(0.4718); }
		39% { transform: scale(0.4794); }
		40% { transform: scale(0.4873); }
		41% { transform: scale(0.4954); }
		42% { transform: scale(0.5038); }
		43% { transform: scale(0.5125); }
		44% { transform: scale(0.5216); }
		45% { transform: scale(0.5309); }
		46% { transform: scale(0.5406); }
		47% { transform: scale(0.5506); }
		48% { transform: scale(0.5610); }
		49% { transform: scale(0.5718); }
		50% { transform: scale(0.5831); }
		51% { transform: scale(0.5948); }
		52% { transform: scale(0.6070); }
		53% { transform: scale(0.6196); }
		54% { transform: scale(0.6329); }
		55% { transform: scale(0.6467); }
		56% { transform: scale(0.6611); }
		57% { transform: scale(0.6762); }
		58% { transform: scale(0.6919); }
		59% { transform: scale(0.7085); }
		60% { transform: scale(0.7258); }
		61% { transform: scale(0.7440); }
		62% { transform: scale(0.7632); }
		63% { transform: scale(0.7833); }
		64% { transform: scale(0.8046); }
		65% { transform: scale(0.8270); }
		66% { transform: scale(0.8508); }
		67% { transform: scale(0.8759); }
		68% { transform: scale(0.9025); }
		69% { transform: scale(0.9309); }
		70% { transform: scale(0.9610); }
		71% { transform: scale(0.9932); }
		72% { transform: scale(1.0277); }
		73% { transform: scale(1.0646); }
		74% { transform: scale(1.1042); }
		75% { transform: scale(1.1469); }
		76% { transform: scale(1.1930); }
		77% { transform: scale(1.2431); }
		78% { transform: scale(1.2974); }
		79% { transform: scale(1.3568); }
		80% { transform: scale(1.4219); }
		81% { transform: scale(1.4935); }
		82% { transform: scale(1.5727); }
		83% { transform: scale(1.6608); }
		84% { transform: scale(1.7593); }
		85% { transform: scale(1.8703); }
		86% { transform: scale(1.9962); }
		87% { transform: scale(2.1403); }
		88% { transform: scale(2.3067); }
		89% { transform: scale(2.5013); }
		90% { transform: scale(2.7318); }
		91% { transform: scale(3.0090); }
		92% { transform: scale(3.3488); }
		93% { transform: scale(3.7738); }
		94% { transform: scale(4.2273); }
		95% { transform: scale(4.6243); }
		96% { transform: scale(4.9005); }
		97% { transform: scale(5.0000); }
		100% { transform: scale(5.0000); }
	}
</style>
