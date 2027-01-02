export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky(
			'https://www.kdocs.cn/kdg/api/v1/configure?idList=appOfficial',
		).json<{ data: { appOfficial: string } }>();
		const {
			kdesktopWinOfficial: [release],
		} = JSON.parse(data.appOfficial) as {
			kdesktopWinOfficial: Array<{ version: string; url: string }>;
		};

		return {
			version: release!.version,
			data: { links: [release!.url.replace('//volcengine-kdocs-cache.', '//qn.cache.')] },
		};
	},
	urls: ({ data: { links } }) => links,
});
