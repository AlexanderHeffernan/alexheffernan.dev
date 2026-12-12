<script lang="ts">
	import CableCar from './CableCar.svelte';
	import Skyline from './Skyline.svelte';
</script>

<defs>
	<g id="bush">
		<path d="M-46 8l5-8-3-1 8-4-2-5 9-2 1-7 5 1 6-9 8 2 3-6 8 1 3-4 5 5 5-2 5 6 8-1 1 6 8 1 4 9 6 4-5 18-12 12-62 2z"/>
		<path fill="#fc8976" opacity=".35" d="M-41 1l5-4 2-6 10-3 3-6 9-3-4 6-7 4-1 4-7 1zm30-24 9-6 5 1 6-2 6 4-8-1-5 4-4-2zm-5 22 4-9 7-1-4 5zm32-13 5-5 7 2-4 3z"/>
	</g>
	<g id="frond">
		<path d="M0 0Q72-66 144 16Q72-60 0 5Z"/>
		{#each Array(28) as _, i}
			{@const t = i/28}
			<path transform="translate({144*t} {148*t*t-132*t+1.5}) rotate({Math.atan((296*t-132)/144)*180/Math.PI}) scale({.46+Math.sin(t*3.9)*.43})" d="M-2 1Q0-11 16-23L3 0Q15 11 19 32Q5 18-2 1"/>
		{/each}
	</g>
	<g id="fern">
		<path d="M-9 227Q24 109-4-2H4Q37 117 12 227Z"/>
		{#each [-1,1] as side}
			{#each [-53,-23,4,29,58] as angle}
				<use href="#frond" transform="scale({side} 1) rotate({angle+side*4}) scale({1-Math.abs(angle)*.006})"/>
			{/each}
		{/each}
	</g>
</defs>

<Skyline />
<path fill="#201837" d="M0 526l177-54 166 47 82-32 170-4 190-9 215-42v368H0z"/>
{#each Array(23) as _, i}
	<use href="#bush" x={104+i*38} y={507+i*29%24} fill={i%2 ? '#43254d' : '#37234a'}/>
{/each}
<ellipse cx="714" cy="531" rx="194" ry="33" fill="#996059"/>
<ellipse cx="714" cy="532" rx="178" ry="28" stroke="var(--glint,#e3916c)" fill="var(--shadow,#624253)"/>
<path stroke="#ba7665" fill="none" d="M636 505l53 56m10-56 59 53m-4-50 61 45m-13-45 50 38"/>
{#each Array(21) as _, i}
	<use href="#bush" x={121+i*43} y={565+i*13%27} fill="#211a3c"/>
{/each}
<use href="#fern" transform="translate(874 425) rotate(-6) scale(1.02)" fill="#100d28"/>
<CableCar />
<use href="#bush" transform="translate(292 472) scale(1.28)" fill="#25193a"/>
<use href="#bush" transform="translate(322 490) scale(.87 1.2)" fill="#1a1535"/>
<use href="#bush" transform="translate(310 525) scale(1.3 1.1)" fill="#161432"/>
<g>
	{#each Array(42) as _, i}
		<use href="#bush" transform="translate({65+i*23} {442+i*12.5+i*i%23}) rotate({i*29%86-43}) scale({.6+i*17%11*.07})" fill={i%2 ? '#161331' : '#211632'}/>
	{/each}
</g>
<path fill="#0a0c21" d="M0 460q200 45 380 135t620 313v40H0z"/>
<use href="#fern" transform="translate(259 526) rotate(9) scale(.78)" fill="#110e26"/>
<use href="#fern" transform="translate(219 566) rotate(-12) scale(.71)" fill="#080b20"/>
<use href="#fern" transform="translate(435 704) rotate(-13) scale(.8)" fill="#080b20"/>
<use href="#fern" transform="translate(908 661) rotate(-8) scale(.89)" fill="#090921"/>
{#each [238,353,505,589] as x}
	<g transform="translate({x} {500+x*.46}) rotate(-11) scale(.81)">
		{#each Array(13) as _,i}
			<path transform="rotate({i*12-73}) scale(1 {.46+(i*31+x)%19*.037})" fill="#080a1c" d="M-5 3Q-7-62 18-115Q6-68 6 0Z"/>
		{/each}
	</g>
{/each}
