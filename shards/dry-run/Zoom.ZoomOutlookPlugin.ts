export default defineShard({
	strategy: async () => {
		const { result } = await Anthelion.ky('https://zoom.us/rest/download?os=win').json<{
			result: { downloadVO: { outlookPlugin: { version: string; packageName: string } } };
		}>();
		const { version, packageName } = result.downloadVO.outlookPlugin;

		return {
			version: version.split('.').slice(0, 3).join('.'),
			data: { links: [`https://zoom.us/client/${version}/${packageName}`] },
		};
	},
	urls: ({ data: { links } }) => links,
});
