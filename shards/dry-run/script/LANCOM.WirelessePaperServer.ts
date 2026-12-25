import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import { link } from '../lib/fetch.ts';

// LANCOM downloads are on Rohde & Schwarz's site. File names pad version parts with zeros (10.94.0052), the manifests do not.
export default defineShard(async () => {
	const url = await link('https://rs-nc.rohde-schwarz.com/en/downloads', /\/LANCOM-Wireless-ePaper-Server-[\d.]+-Rel\.exe/);
	const {
		groups: [version],
	} = match(url, /-(\d+(?:\.\d+)+)-/);
	return { version: version.replace(/(?<=^|\.)0+(?=\d)/g, ''), urls: () => [url] };
});
