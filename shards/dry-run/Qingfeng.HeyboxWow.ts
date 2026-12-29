export default defineShard({
	strategy: async () => {
		const {
			result: {
				version_list: [release],
			},
		} = await Anthelion.ky
			.post('https://accoriapi.xiaoheihe.cn/wow/check_new_version_v2/')
			.json<{ result: { version_list: Array<{ Version: string; DownloadPath: string }> } }>();

		return { version: release!.Version, data: { links: [release!.DownloadPath] } };
	},
	urls: ({ data: { links } }) => links,
});
