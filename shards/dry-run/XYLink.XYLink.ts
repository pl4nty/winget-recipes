export default defineShard({
	strategy: async () => {
		const { versionName, appUrl } = await Anthelion.ky(
			'https://cloud.xylink.com/api/rest/en/version?platform=desktop_pc',
		).json<{ versionName: string; appUrl: string }>();

		return { version: versionName, data: { links: [appUrl.split('?')[0]!] } };
	},
	urls: ({ data: { links } }) => links,
});
