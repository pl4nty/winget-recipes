export default defineShard({
	strategy: async () => {
		const { result } = await Anthelion.ky('https://zoom.us/rest/download?os=win').json<{
			result: { downloadVO: { zoomRC: { displayVersion: string; packageName: string } } };
		}>();
		const { displayVersion, packageName } = result.downloadVO.zoomRC;
		const {
			groups: [base, patch, build],
		} = Anthelion.match(displayVersion, /(\d+\.\d+)\.(\d+) \((\d+)\)/);

		return {
			version: `${base}.${build}`,
			data: { links: [`https://zoom.us/client/${base}.${patch}.${build}/${packageName}`] },
		};
	},
	urls: ({ data: { links } }) => links,
});
