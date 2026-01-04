import alchemy from "alchemy";
import { Astro } from "alchemy/cloudflare";

const app = await alchemy("alchemy-astro-monorepo");

export const worker = await Astro("web");

console.log(worker.url);

await app.finalize();
