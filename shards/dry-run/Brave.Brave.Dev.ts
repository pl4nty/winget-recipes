const APP_ID = '{CB2150F2-595F-4633-891A-E39720CE0531}';
const CHANNELS = ['x86-dev', 'x64-dev', 'arm64-dev'];

export default defineShard({
	strategy: async () => {
		// Brave's Omaha update server answers one <app> per channel/architecture.
		const apps = CHANNELS.map(
			(ap) =>
				`<app appid="${APP_ID}" ap="${ap}" version="" nextversion="" lang="" brand="" client=""><updatecheck /></app>`,
		).join('');
		const xml = await fetch('https://updates.bravesoftware.com/service/update2', {
			method: 'POST',
			headers: { 'Content-Type': 'application/xml' },
			body: `<?xml version="1.0" encoding="UTF-8"?><request protocol="3.0" updaterversion="1" ismachine="0" sessionid="{${crypto.randomUUID()}}" requestid="{${crypto.randomUUID()}}"><os platform="win" version="10" sp="" arch="x64" />${apps}</request>`,
		}).then((response) => response.text());

		const installers = [...xml.matchAll(/<app\b[\s\S]*?<\/app>/gi)].map(([app]) => {
			const codebase = /codebase="(https:\/\/updates-cdn\.bravesoftware\.com\/[^"]+\/)"/i.exec(
				app,
			)?.[1];
			const version = /<manifest\s+version="(\d+(?:\.\d+)+)"/i.exec(app)?.[1];
			const name = /<package\s+name="([^"]+\.exe)"/i.exec(app)?.[1];
			if (!codebase || !version || !name)
				throw new Error('Brave Dev update check returned no installer');
			return { version, url: `${codebase}${name}` };
		});
		if (installers.length !== CHANNELS.length) throw new Error('Missing Brave Dev architecture');
		const versions = new Set(installers.map((installer) => installer.version));
		if (versions.size !== 1)
			throw new Error(`Inconsistent Brave Dev versions: ${[...versions].join(', ')}`);

		return { version: installers[0].version, data: { installers } };
	},
	urls: ({ data: { installers } }) => installers.map((installer) => installer.url),
});
