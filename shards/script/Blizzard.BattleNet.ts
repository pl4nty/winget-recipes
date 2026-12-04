import { defineShard } from 'anthelion';

// The download link redirects to a path versioned by the setup stub, not the app, so komac reads the product version.
export default defineShard(async () => {
	const response = await fetch('https://downloader.battle.net/download/getInstaller?os=win&installer=Battle.net-Setup.exe', {
		method: 'HEAD',
		redirect: 'manual',
	});
	const url = response.headers.get('location');
	if (!url) throw new Error('No installer redirect for Battle.net');

	return {
		version: { source: 'product' },
		urls: () => [url],
		state: url,
	};
});
