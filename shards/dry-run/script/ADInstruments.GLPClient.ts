import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import { text } from '../lib/fetch.ts';

export default defineShard(async () => {
	const page = await text('https://www.adinstruments.com/support/downloads/windows/glp-client');
	const {
		groups: [link],
	} = match(page, /href="([^"]+\.msi)"/i, 'No .msi link found');
	const { url } = await fetch(new URL(link, 'https://www.adinstruments.com/'), { method: 'HEAD' });
	return { version: { source: 'display' }, urls: () => [url] };
});
