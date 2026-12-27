const feed = 'https://api.bilibili.com/x/elec-frontend/update/latest.yml';

export default defineShard({
	strategy: async () => {
		const yaml = await fetch(feed).then((response) => response.text());
		const version = /^version: (\d+(?:\.\d+)+)\s*$/m.exec(yaml)?.[1];
		const path = /^path: (\S+\.exe)\s*$/m.exec(yaml)?.[1];
		if (!version || !path) throw new Error('Bilibili version not found');

		return { version, data: { path } };
	},
	urls: async ({ version, data: { path } }) => {
		// The API only redirects to the versioned installer on the vendor's CDN
		const { headers, status } = await fetch(new URL(path, feed), {
			method: 'HEAD',
			redirect: 'manual',
		});
		const url = headers.get('location');
		if (!url?.includes(version))
			throw new Error(`No CDN installer for Bilibili ${version} (${status})`);
		return [url];
	},
});
