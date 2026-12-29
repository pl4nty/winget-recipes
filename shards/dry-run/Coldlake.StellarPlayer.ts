export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky(
			'https://api.stellarplayer.com/v1/cfg/getConfig?cfgKey=nZngW7WDWeVxm',
		).json<{ data: { cfgInfo: { nZngW7WDWeVxm: { cfgDetail: string } } } }>();
		const { offical_http_address: link } = JSON.parse(data.cfgInfo.nZngW7WDWeVxm.cfgDetail) as {
			offical_http_address: string;
		};

		return { version: link, data: { links: [link] } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
