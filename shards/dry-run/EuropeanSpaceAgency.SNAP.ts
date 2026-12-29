export default defineShard({
	strategy: async () => {
		const version = (
			await Anthelion.ky('https://step.esa.int/downloads/VERSION.txt').text()
		).trim();

		return {
			version,
			data: {
				links: [
					`https://download.esa.int/step/snap/${version.split('.').slice(0, 2).join('.')}/installers/esa-snap_all_windows-${version}.exe`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
