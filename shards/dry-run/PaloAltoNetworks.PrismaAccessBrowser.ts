export default defineShard({
	strategy: async () => {
		const links = await Promise.all(
			['x64', 'arm64'].map(async (arch) => {
				const feed = await Anthelion.ky(
					`https://releases.talon-sec.com/api/v1/appcast.xml?appid={dfef2477-4f0e-454b-bc0d-03ce61074e4c}&platform=win&architecture=${arch}&channel=packaged`,
				).text();
				return [...feed.matchAll(/<enclosure[^>]*url="([^"]+)"/g)].at(-1)![1]!;
			}),
		);
		const {
			groups: [version],
		} = Anthelion.match(links[0], /installer_(\d+(?:_\d+){3})/);

		return { version: version.replaceAll('_', '.'), data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
