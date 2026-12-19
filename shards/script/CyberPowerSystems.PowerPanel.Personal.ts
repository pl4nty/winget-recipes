import { defineShard } from 'anthelion';

// The product page answers 405 unless the request has a browser User-Agent.
export default defineShard(async () => {
	const page = await fetch('https://www.cyberpowersystems.com/product/software/power-panel-personal/powerpanel-personal-windows/', {
		headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36' },
	}).then((response) => response.text());
	const version = page.match(/https:\/\/dl4jz3rbrsfum\.cloudfront\.net\/software\/PPP_Windows_v(\d+(?:\.\d+)+)\.exe/)?.[1];
	if (!version) throw new Error('No PowerPanel Personal installer found');

	return {
		version,
		urls: () => [`https://dl4jz3rbrsfum.cloudfront.net/software/PPP_Windows_v${version}.exe`],
	};
});
