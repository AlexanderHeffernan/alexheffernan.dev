import * as server from '../entries/pages/writing/_slug_/_page.server.ts.js';

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/writing/_slug_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/writing/[slug]/+page.server.ts";
export const imports = ["_app/immutable/nodes/4.BBM-VSdr.js","_app/immutable/chunks/DcQjem9r.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/CGCfzXFT.js","_app/immutable/chunks/DR9ibfky.js","_app/immutable/chunks/DWjKzTF3.js","_app/immutable/chunks/BWLyczra.js"];
export const stylesheets = ["_app/immutable/assets/CopyLink.BwwwNEhF.css","_app/immutable/assets/4.DTonF7AJ.css"];
export const fonts = [];
