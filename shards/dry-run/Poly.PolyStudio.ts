export default defineShard({
	strategy: async () => {
		const builds = await Promise.all(
			['lens-desktop-windows', 'lens-desktop-windows-arm'].map(async (pid) => {
				const query = `query { availableProductSoftwareByPid(pid: "${pid}", releaseChannel: "marketing") { version productBuild { archiveUrl } } }`;
				const { data } = await Anthelion.ky
					.post('https://api.silica-prod01.io.lens.poly.com/graphql', { json: { query } })
					.json<{
						data: {
							availableProductSoftwareByPid: {
								version: string;
								productBuild: { archiveUrl: string };
							};
						};
					}>();
				return data.availableProductSoftwareByPid;
			}),
		);

		return {
			version: builds[0]!.version,
			data: { links: builds.map(({ productBuild }) => productBuild.archiveUrl) },
		};
	},
	urls: ({ data: { links } }) => links,
});
