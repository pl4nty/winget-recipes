export default defineShard({
	strategy: async () => {
		const { result } = await Anthelion.ky('https://zoom.us/rest/download?os=win').json<{
			result: { downloadVO: { zoomRoomsX64: { displayVersion: string } } };
		}>();
		const {
			groups: [version, build],
		} = Anthelion.match(result.downloadVO.zoomRoomsX64.displayVersion, /(\d+(?:\.\d+)+) \((\d+)\)/);

		return {
			version,
			data: {
				links: ['exe', 'msi'].map(
					(type) =>
						`https://cdn.zoom.us/prod/${version}.${build}/x64/zoomrooms-${version}.${build}-x64.${type}`,
				),
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
