export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://github.com/MSEndpointMgr/IntuneDebugToolkit').text();
		const {
			groups: [version],
		} = Anthelion.match(page, /IntuneDebugToolkit-(\d+(?:\.\d+)+)\.msi/);

		return {
			version,
			data: {
				links: [
					`https://raw.githubusercontent.com/MSEndpointMgr/IntuneDebugToolkit/HEAD/IntuneDebugToolkit-${version}.msi`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
