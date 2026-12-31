import * as server from '../entries/pages/_page.server.ts.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/+page.server.ts";
export const imports = ["_app/immutable/nodes/2.8fBuWlbM.js","_app/immutable/chunks/DcQjem9r.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/CGCfzXFT.js","_app/immutable/chunks/DR9ibfky.js","_app/immutable/chunks/CmD9PlTk.js","_app/immutable/chunks/BWLyczra.js","_app/immutable/chunks/DUTjbZNf.js"];
export const stylesheets = ["_app/immutable/assets/2.CQ7hTPDU.css","_app/immutable/assets/Workstation.QNuBlDmh.css"];
export const fonts = [];
