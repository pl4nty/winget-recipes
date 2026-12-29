export default defineShard({
	strategy: async () => {
		const release = (
			await Anthelion.ky('https://download-otel.sumologic.com/latest_version').text()
		).trim();
		const version = release.replace('-', '.');

		return {
			version,
			data: {
				links: [
					`https://download-otel.sumologic.com/${release}/otelcol-sumo_${version}_en-US.x64-fips.msi`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
