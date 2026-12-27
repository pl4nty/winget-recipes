export default defineShard({
	strategy: async () => {
		// The desktop client config names the current Windows release directory.
		const config = (await fetch('https://api.tongyi.com/dialog/guest/desktop/client/config/get', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: '{}',
		}).then((response) => response.json())) as {
			data?: { updater?: { win32?: { url?: string } } };
		};
		const base = config.data?.updater?.win32?.url;
		if (!base) throw new Error('Qianwen Windows updater URL not found');

		const prefix = `${base.replace(/\/+$/, '')}/win32/x64/`;
		const feed = await fetch(`${prefix}latest.yml`).then((response) => response.text());
		const version = /^version:\s*['"]?(\d+(?:\.\d+)+)['"]?\s*$/im.exec(feed)?.[1];
		const file = /^\s*-\s*url:\s*['"]?(qwenclient_setup_[^'"\s]+\.exe)['"]?\s*$/im.exec(feed)?.[1];
		if (!version || !file)
			throw new Error('Qianwen latest.yml did not contain a version and installer');

		return { version, data: { file, prefix } };
	},
	urls: ({ data: { file, prefix } }) => [new URL(file, prefix).href],
});
