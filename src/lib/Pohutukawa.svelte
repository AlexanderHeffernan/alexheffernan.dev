<script lang="ts">
	const id = $props.id();
</script>

<defs>
	<g id="{id}-spray">
		<path fill="none" stroke="#18112b" stroke-width="2" d="M0 0Q-39-35-99-25M-39-22l-19-21M-53-25l-21 12"/>
		{#each Array(23) as _,i}
			<g transform="translate({-i*4} {i*i*.059-i*2.42}) rotate({i%2?18+i*31%68:-16-i*17%56}) scale({.54+i*19%12*.041})">
				<path fill={['#17132e','#211532','#38203d','#0c1028'][i%4]} d="M1 1Q-21-14-40 1Q-14 10 1 1"/>
				<path fill="var(--rim,#ff975a)" opacity=".55" d="M-40 1Q-24-11-9-4Q-23-8-40 1"/>
			</g>
		{/each}
	</g>
	<g id="{id}-flower">
		{#each Array(12) as _,i}
			<path transform="rotate({i*13-72}) scale({.55+i*7%9*.06})" fill="var(--bloom,#f04443)" d="M0 1Q-7-9-3-19L-2-13 1-23Q3-7 0 1"/>
		{/each}
		<path stroke="#ffb46b" stroke-width="2" stroke-dasharray="1 3" fill="none" d="M-14-4Q0-29 16-4"/>
	</g>
	<g id="{id}-branch">
		{#each [8,39,73,-24,-48] as angle}
			<use href="#{id}-spray" transform="rotate({angle}) scale({.74+angle*.003})"/>
		{/each}
		<use href="#{id}-flower" transform="translate(-55 -37) rotate(-55)"/>
		<use href="#{id}-flower" transform="translate(-74 -20) rotate(-80) scale(.7)"/>
	</g>
</defs>
<g fill="#100d23">
	<path d="M1016 445Q878 348 868 263L804 188 733 167 693 171 734 161 809 174 839 201 819 151 776 109 744 94 793 108 838 147 872 214 900 223 882 113 905 38 930 88 925 205 971 273 1010 282Z"/>
	<path d="M918 289L819 257 777 222 720 231 680 218 721 226 780 213 825 241 891 258Z"/>
	{#each [[740,166,.86,8],[792,180,1.15,23],[828,163,1.06,38],[770,113,.83,-8],[905,79,1.24,-20],[770,218,.72,-20],[821,252,.88,-37],[875,264,.72,-55],[907,153,.9,25],[924,224,1.1,12],[980,279,1.2,-41],[990,138,1.3,23]] as [x,y,s,r]}
		<use href="#{id}-branch" transform="translate({x} {y}) rotate({r}) scale({s})"/>
	{/each}
</g>
