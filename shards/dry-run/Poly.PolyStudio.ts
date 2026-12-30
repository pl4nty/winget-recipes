export default defineShard({
	strategy: async () => {
		const query =
			'query { availableProductSoftwareByPid(pid: "lens-desktop-windows", releaseChannel: "marketing") { version } }';
		const { data } = await Anthelion.ky
			.post('https://api.silica-prod01.io.lens.poly.com/graphql', { json: { query } })
			.json<{ data: { availableProductSoftwareByPid: { version: string } } }>();

		return { version: data.availableProductSoftwareByPid.version };
	},
	urls: [
		'https://swupdate.lens.poly.com/lens-desktop-windows/{version}/0/PolyStudio-{version}-x64.msi',
		'https://swupdate.lens.poly.com/lens-desktop-windows-arm/{version}/0/PolyStudio-{version}-ARM64.msi',
	],
});
