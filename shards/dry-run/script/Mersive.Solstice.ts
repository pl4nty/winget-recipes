import { defineShard } from 'anthelion';
import { link, resolve } from '../lib/fetch.ts';

// The page can link an older file name that redirects to the newest one.
export default defineShard(async () => {
	const url = await resolve(await link('https://www.mersive.com/downloads', /\/SolsticeClient-[\d.]+\.msi/), { method: 'HEAD' });
	return { version: { source: 'product' }, urls: () => [url] };
});
