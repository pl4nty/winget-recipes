// The upgrade API only answers with the platform header; its url is a
// per-version folder holding an electron-builder latest.yml.
export default defineShard({
	strategy: async () => {
		const { data } = await fetch('https://api.123278.com/api/version_upgrade', {
			headers: { platform: 'pc' },
		}).then((response) => response.json());
		const feed = await fetch(`${data.url}/latest.yml`).then((response) => response.text());
		const version = /^version:\s*['"]?(\d+(?:\.\d+)+)/im.exec(feed)?.[1];
		const file = /^\s*-\s*url:\s*['"]?(123pan_[^'"\s]+\.exe)/im.exec(feed)?.[1];
		if (!version || !file) throw new Error('123pan latest.yml has no version or installer');

		return { version: `${version}.0`, data: { data, file } };
	},
	urls: ({ data: { data, file } }) => [
		{ url: `${data.url}/${file}`, overrides: { Architecture: 'x64' } },
	],
});
