export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://e.seewo.com/').text();
		const {
			groups: [apps],
		} = Anthelion.match(page, /var apps_str = '(.+?)';/);
		const app = (
			JSON.parse(apps.replaceAll('&quot;', '"').replaceAll('&amp;', '&')) as {
				packageCode: string;
				softInfos: {
					softCode: string;
					useSystem: number;
					softVersion: string;
					downloadUrl: string;
				}[];
			}[]
		)
			.find(({ packageCode }) => packageCode === 'seewoinput')
			?.softInfos.find(({ useSystem }) => useSystem === 1);
		if (!app) throw new Error('No Windows version of seewoinput');

		return { version: app.softVersion, data: { links: [app.downloadUrl] } };
	},
	version: { source: 'file' },
	urls: ({ data: { links } }) => links,
});
