export default defineShard({
	strategy: async () => {
		const links = await Promise.all(
			['com', 'cn'].map(async (domain) => {
				const { result } = await Anthelion.ky
					.post(`https://api.crealitycloud.${domain}/api/cxy/search/softwareSearch`, {
						headers: {
							__CXY_APP_CH_: 'creality',
							__CXY_APP_ID_: 'creality_model',
							__CXY_APP_VER_: '6.0.0',
							__CXY_BRAND_: 'creality',
							__CXY_DUID_: '11111111-1111-1111-1111-111111111111',
							__CXY_OS_LANG_: '0',
							__CXY_OS_VER_: 'win',
							__CXY_PLATFORM_: '11',
							__CXY_TIMEZONE_: '0',
						},
						json: { page: 1, pageSize: 999, platform: 1, type: 7 },
					})
					.json<{ result: { list: Array<{ fileUrl: string }> } }>();
				return result.list[0]!.fileUrl;
			}),
		);
		const {
			groups: [version],
		} = Anthelion.match(links[0], /(\d+(?:\.\d+)+)/);

		return { version: version.split('.').slice(0, 3).join('.'), data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
