export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky
			.post('https://hao.lenovo.com.cn/browser-service-api/release', {
				json: {
					browserActive: 0,
					browserChannel: '10',
					browserVersion: '9.0.3.1311',
					osBits: '64',
					sn: '0',
				},
			})
			.json<{ data: { releaseUrl: string } }>();
		const feed = await Anthelion.ky(`${data.releaseUrl}SLBUpdate.ini`).text();
		const file = feed
			.split('\n')
			.map((line) =>
				line
					.slice(line.indexOf('=') + 1)
					.trim()
					.split('#'),
			)
			.find(([, , path]) => path?.includes('\\installer\\'));
		if (!file) throw new Error('No installer in the feed');
		const [name, version] = file as [string, string];

		return {
			version,
			data: { links: [`${data.releaseUrl}RootPath/SLBInstall/${version}/${name}.zip`] },
		};
	},
	urls: ({ data: { links } }) => links,
});
