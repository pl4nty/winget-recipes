import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The download link redirects through a numbered API URL to the versioned installer.
export default defineShard(async () => {
	let url = 'https://herd.laravel.com/download/windows';
	for (let hop = 0; hop < 3 && !/\.exe$/.test(url); hop++) {
		const response = await fetch(url, { method: 'HEAD', redirect: 'manual' });
		const location = response.headers.get('location');
		if (!location) throw new Error(`No redirect location found for ${url}`);
		url = new URL(location, url).href;
	}
	const {
		captures: { version },
	} = match(url, /\/app_versions\/Herd-(?<version>\d+(?:\.\d+)+)-setup\.exe$/, 'No Herd installer redirect found');

	return {
		version,
		urls: () => [url],
	};
});
