import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The installer is a small stub with an older version of its own. The product page data has the release's version parts.
// The page stores its data as a flat array in which objects refer to their values by index.
const url = 'https://releases.reincubate.com/iphonebackupextractor-latest.exe';

export default defineShard(async () => {
	const page = await fetch('https://reincubate.com/iphone-backup-extractor/').then((response) => response.text());
	const {
		groups: [json],
	} = match(page, /<script[^>]*id="__NUXT_DATA__"[^>]*>([\s\S]*?)<\/script>/, 'No page data found');
	const data: any[] = JSON.parse(json);
	const download = data.find((value) => value?.release !== undefined && data[value.url] === url);
	if (!download) throw new Error('No release found for the installer');
	const parts = data[data[download.release].version_info];

	return {
		version: ['major', 'minor', 'patch', 'build'].map((part) => data[parts[part]]).join('.'),
		urls: () => [url],
		replace: true,
	};
});
