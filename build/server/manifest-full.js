export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["apple-touch-icon.png","archive/2025/favicon.ico","archive/2025/index.html","archive/2025/logo192.png","archive/2025/manifest.json","archive/2025/static/css/main.a253d773.css","archive/2025/static/js/592.7881a785.chunk.js","archive/2025/static/js/main.636a1ce9.js","archive/2025/static/js/main.636a1ce9.js.LICENSE.txt","archive/2025/static/media/AVCProject1.648da3cc0ff97deb84e1.jpeg","archive/2025/static/media/AVCProject2.152d6ae5ef04236cec62.jpeg","archive/2025/static/media/AVCProject3.4c187d7875480e4e92c1.jpeg","archive/2025/static/media/AVCProject4.4420c1b071f742c60a91.jpeg","archive/2025/static/media/AVCProject5.7106c77e02d8543de030.jpeg","archive/2025/static/media/AVCProject6.1db2374e3036c1eb659b.jpeg","archive/2025/static/media/AVCProject7.f2b45c780cdfb31bd4d0.jpeg","archive/2025/static/media/Avatar-2-orange.a84abdaae1ca2dcb5838.png","archive/2025/static/media/Avatar-2.57d9e25101dc14fbb047.png","archive/2025/static/media/CodeCompass1.d12d03112d3f91c260a5.png","archive/2025/static/media/CodeCompass10.6d2e9926a212b19f9984.png","archive/2025/static/media/CodeCompass11.cf53a886e05ae12d73ab.png","archive/2025/static/media/CodeCompass12.c2d963ea88398504a0ea.png","archive/2025/static/media/CodeCompass2.965827c805a37b79f51a.png","archive/2025/static/media/CodeCompass3.b4fad05e7f4fa6eb61f3.png","archive/2025/static/media/CodeCompass4.609677b54e5e63f49aa2.png","archive/2025/static/media/CodeCompass5.07f60909f94aa6357b47.png","archive/2025/static/media/CodeCompass6.9a5f01850ab89179f934.png","archive/2025/static/media/CodeCompass7.228865d92612da898b65.png","archive/2025/static/media/CodeCompass8.143522eacac1d1393371.png","archive/2025/static/media/CodeCompass9.dcd347b0ffe4dcd08910.png","archive/2025/static/media/DeathWave1.6221dd12965c8acb2264.png","archive/2025/static/media/DeathWave2.aa5cfc3d837f8a2ec82c.png","archive/2025/static/media/DeathWave3.4e93998936f906d9e5ed.png","archive/2025/static/media/DeathWave4.c6fa131acd14fd5cb975.png","archive/2025/static/media/HomeStagedIT1.558dcf490bc1a137246c.png","archive/2025/static/media/HomeStagedIT2.df22a66cf7e36f1eefa3.png","archive/2025/static/media/HomeStagedIT3.93b9301c0e7f1c12f19b.png","archive/2025/static/media/HomeStagedIT4.4a42e5e56de010e7469f.png","archive/2025/static/media/HomeStagedIT5.41259a2a94ccf7185e3b.png","archive/2025/static/media/HomeStagedIT6.97e66187e004c00a4915.png","archive/2025/static/media/HomeStagedIT7.60210bb79f739392f121.png","archive/2025/static/media/HomeStagedIT8.d5060e0680969f35abb5.png","archive/2025/static/media/LoneWolf1.3c294b9bc3c54258bae9.jpg","archive/2025/static/media/LoneWolf10.3b150f134c66277ffa3b.jpg","archive/2025/static/media/LoneWolf11.54ec8fb46581335cfec3.jpg","archive/2025/static/media/LoneWolf12.427fa80416e6c60fd1ee.jpg","archive/2025/static/media/LoneWolf13.903c372fa788e2bbe454.jpg","archive/2025/static/media/LoneWolf14.eaac4db19122c874b541.jpg","archive/2025/static/media/LoneWolf15.98704701fd6090b0070c.png","archive/2025/static/media/LoneWolf16.695eab49df53d260ad4a.png","archive/2025/static/media/LoneWolf17.085e67afa8a2ab15899f.png","archive/2025/static/media/LoneWolf18.82eb33357fce7b617926.png","archive/2025/static/media/LoneWolf19.6a9a0b53fb11c63ad855.png","archive/2025/static/media/LoneWolf2.894d55c53b480dc86a3a.jpg","archive/2025/static/media/LoneWolf3.d01b9dd94be72aa72f16.jpg","archive/2025/static/media/LoneWolf4.540ae9f1e3fbeabc96da.jpg","archive/2025/static/media/LoneWolf5.4f01851edbaafd725acb.jpg","archive/2025/static/media/LoneWolf6.6f3c2dae1f34c80a35e9.jpg","archive/2025/static/media/LoneWolf7.dbf848bd27e49508fb1c.jpg","archive/2025/static/media/LoneWolf8.eaa7557526a74111086e.jpg","archive/2025/static/media/LoneWolf9.1e6a3f62f994dd7085cd.jpg","archive/2025/static/media/PureWaterNZ-Article.6436dd07825868ebdce3.png","archive/2025/static/media/PureWaterNZ-HomeScreen.2aff99be0530d60ee8f8.png","archive/2025/static/media/PureWaterNZ-Login.8f8edb435ce225a381d7.png","archive/2025/static/media/RFM-ArtistPage.5ee03fc83fb33ea3315a.png","archive/2025/static/media/RFM-ExplorePage.0d5281aaba6c95ffc74e.png","archive/2025/static/media/RFM-HomePage.d01bc85b789b1096a778.png","archive/2025/static/media/RFM-LibraryPage.236ee52123229d3bc93c.png","archive/2025/static/media/ServerWatch1.7ef6856dc1485c782ccc.png","archive/2025/static/media/ServerWatch2.35fefe891b69022e6067.png","archive/2025/static/media/ServerWatch3.940e1728744e977a8d41.png","archive/2025/static/media/WingedWarfare1.db52de9230295e3e9ff6.png","archive/2025/static/media/WingedWarfare2.387088df58022c4d6552.png","archive/2025/static/media/WingedWarfare3.cc9cef914aa729377b76.png","archive/2025/static/media/WingedWarfare4.c5ebc63df1035aeea537.png","archive/2025/static/media/WingedWarfare5.15144cdfea5bd084f564.png","archive/2025/static/media/WingedWarfare6.bd1b4c1e690f375f21b2.png","archive/2025/static/media/WingedWarfare7.fb822e0d2181535351a1.png","archive/2025/static/media/XRBWebsite1.bf38d00efb1fccb63bdc.png","archive/2025/static/media/XRBWebsite2.9aeaf7f19524a36844a7.png","archive/2025/static/media/XRBWebsite3.a99f88044ff39efecaa1.png","archive/2025/static/media/XRBWebsite4.2063beb69c7a76ce1277.png","archive/2025/static/media/XRBWebsite5.c77a0eff54196655ee2c.png","archive/2025/static/media/background.b2a298e03b609c0aea3c.png","archive/2025/static/media/scroll-down-arrow.dc433f825b7ad3163aad.gif","archive/2025/static/media/vector-1.e50092d6083313af9720.png","archive/2025/static/media/vector-2.da36ceb6b3f4e9507a18.png","archive/2026/_nuxt/entry.66_GJVVl.css","archive/2026/api/uploads/projects/2-1771798498697.png","archive/2026/api/uploads/projects/2-1771798997009.png","archive/2026/api/uploads/projects/2-1771798997472.png","archive/2026/api/uploads/projects/2-1771798997724.png","archive/2026/api/uploads/projects/2-1771798998547.png","archive/2026/api/uploads/projects/2-1771798998932.png","archive/2026/api/uploads/projects/2-1771798999247.png","archive/2026/api/uploads/projects/4-1772152452362.png","archive/2026/api/uploads/projects/4-1772152456162.png","archive/2026/api/uploads/projects/4-1772152462163.png","archive/2026/api/uploads/projects/4-1772152462383.png","archive/2026/api/uploads/projects/5-1772676843116.png","archive/2026/api/uploads/projects/5-1772676843295.png","archive/2026/api/uploads/projects/5-1772676843508.png","archive/2026/api/uploads/projects/5-1772676883967.png","archive/2026/api/uploads/projects/6-1787375874125.png","archive/2026/api/uploads/projects/6-1787376177444.png","archive/2026/api/uploads/projects/6-1787376182240.png","archive/2026/api/uploads/projects/6-1787376186531.png","archive/2026/api/uploads/writing/002dc8e5-f9c4-4fbe-adda-29d9792525ad.png","archive/2026/api/uploads/writing/006d3d76-a75a-4ae1-bb60-7f1e71acf5ae.jpeg","archive/2026/api/uploads/writing/1a68e680-2163-4e5b-8ac2-e4478dbf06cc.png","archive/2026/api/uploads/writing/5fa077dc-b073-4cf3-950b-424d7b536951.png","archive/2026/api/uploads/writing/c2950d5b-06a8-4433-9be2-d9001fb66df5.jpeg","archive/2026/api/uploads/writing/d8dd4b64-48f6-45f6-a25c-22b59d5268a4.png","archive/2026/api/uploads/writing/f2f270ab-bb1c-4a4d-8a32-cbcb8ad3d7e7.png","archive/2026/apple-touch-icon.png","archive/2026/favicon.ico","archive/2026/headshot.jpeg","archive/2026/index.html","archive/2026/projects/index.html","archive/2026/projects/node-race/index.html","archive/2026/projects/rashun/index.html","archive/2026/projects/server-watch/index.html","archive/2026/projects/the-last-light/index.html","archive/2026/writing/better-ai-development-through-iteration/index.html","archive/2026/writing/index.html","archive/2026/writing/taking-rashun-cross-platform/index.html","archive/2026/writing/the-art-of-polish/index.html","archive/2026/writing/using-ai-as-a-developer/index.html","archive/2026/writing/using-ai-every-day-without-spending-a-dollar/index.html","archive/covers/2025.webp","archive/covers/2026.webp","education/honours-poster-full.webp","education/honours-poster.webp","education/st-pats-dux.webp","experience/autohive.webp","experience/homestagedit.webp","experience/xrb.webp","favicon.png","images/avatar.webp","images/desk.webp","images/headshot.webp","logos/autohive.png","logos/homestagedit.svg","logos/lastpeek.svg","logos/rashun.webp","logos/st-pats.png","logos/stoke.webp","logos/the-last-light.png","logos/vuw.png","logos/xrb.svg","projects/homestagedit-api/film.mp4","projects/homestagedit-api/film.webp","projects/homestagedit-mobile/add-stock.webp","projects/homestagedit-mobile/dashboard.webp","projects/homestagedit-mobile/film.mp4","projects/homestagedit-mobile/film.webp","projects/homestagedit-mobile/jobs-photos.webp","projects/homestagedit-mobile/plan-pick.webp","projects/homestagedit-mobile.webp","projects/homestagedit.webp","projects/lastpeek/agents-mcp.webp","projects/lastpeek/drafts-queue.webp","projects/lastpeek/film.mp4","projects/lastpeek/film.webp","projects/lastpeek/friend-review-agent.webp","projects/lastpeek/landing-hero.webp","projects/lastpeek/linkedin-version.webp","projects/lastpeek/x-draft-feedback.webp","projects/lastpeek.webp","projects/motion/homestagedit-mobile.mp4","projects/motion/homestagedit-mobile.webp","projects/motion/lastpeek.mp4","projects/motion/lastpeek.webp","projects/motion/rashun.mp4","projects/motion/rashun.webp","projects/motion/stoke.mp4","projects/motion/stoke.webp","projects/motion/the-last-light.mp4","projects/motion/the-last-light.webp","projects/motion/tll-bg.webp","projects/rashun/amp.png","projects/rashun/cli.webp","projects/rashun/codex.png","projects/rashun/copilot.png","projects/rashun/film.mp4","projects/rashun/film.webp","projects/rashun/menu-bar.webp","projects/rashun/preferences.webp","projects/rashun/usage-history.webp","projects/rashun.webp","projects/stoke/celebration.webp","projects/stoke/favourites.webp","projects/stoke/film.mp4","projects/stoke/film.webp","projects/stoke/popover.webp","projects/stoke/settings.webp","projects/stoke/streak-grid.webp","projects/stoke/windows-tray.webp","projects/stoke.webp","projects/the-last-light/trailer.mp4","projects/the-last-light/trailer.webp","projects/the-last-light.webp","writing/better-ai-development-through-iteration/cover.webp","writing/better-ai-development-through-iteration/figure-1.webp","writing/taking-rashun-cross-platform/cover.webp","writing/taking-rashun-cross-platform/figure-1.webp","writing/the-art-of-polish/cover.webp","writing/using-ai-as-a-developer/cover.webp","writing/using-ai-every-day-without-spending-a-dollar/cover.webp"]),
	mime_types: {".png":"image/png",".ico":"image/x-icon",".html":"text/html",".json":"application/json",".css":"text/css",".js":"text/javascript",".txt":"text/plain",".jpeg":"image/jpeg",".jpg":"image/jpeg",".gif":"image/gif",".webp":"image/webp",".svg":"image/svg+xml",".mp4":"video/mp4",".pdf":"application/pdf"},
	client: {start:"_app/immutable/entry/start.B1rz0Fen.js",app:"_app/immutable/entry/app.D7SHWSZk.js",imports:["_app/immutable/entry/start.B1rz0Fen.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/DUTjbZNf.js","_app/immutable/chunks/CmmRZn3k.js","_app/immutable/chunks/kROBeWOE.js","_app/immutable/chunks/DcQjem9r.js","_app/immutable/entry/app.D7SHWSZk.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/activity.json",
			pattern: /^\/activity\.json\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/activity.json/_server.ts.js'))
		},
		{
			id: "/archive/2026/projects/server-watch/serverwatch.alexheffernan.dev",
			pattern: /^\/archive\/2026\/projects\/server-watch\/serverwatch\.alexheffernan\.dev\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/archive/2026/projects/server-watch/serverwatch.alexheffernan.dev/_server.ts.js'))
		},
		{
			id: "/llms.txt",
			pattern: /^\/llms\.txt\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/llms.txt/_server.ts.js'))
		},
		{
			id: "/og/[...path]",
			pattern: /^\/og(?:\/([^]*))?\/?$/,
			params: [{"name":"path","optional":false,"rest":true,"chained":true}],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/og/_...path_/_server.ts.js'))
		},
		{
			id: "/projects/[slug]",
			pattern: /^\/projects\/([^/]+?)\/?$/,
			params: [{"name":"slug","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/resume.pdf",
			pattern: /^\/resume\.pdf\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/resume.pdf/_server.ts.js'))
		},
		{
			id: "/robots.txt",
			pattern: /^\/robots\.txt\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/robots.txt/_server.ts.js'))
		},
		{
			id: "/rss.xml",
			pattern: /^\/rss\.xml\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/rss.xml/_server.ts.js'))
		},
		{
			id: "/sitemap.xml",
			pattern: /^\/sitemap\.xml\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/sitemap.xml/_server.ts.js'))
		},
		{
			id: "/writing/[slug]",
			pattern: /^\/writing\/([^/]+?)\/?$/,
			params: [{"name":"slug","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {"_app/immutable/assets/resume.D0gfZzx4.pdf":19582}
}
})();
