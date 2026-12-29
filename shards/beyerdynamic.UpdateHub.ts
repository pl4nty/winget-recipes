const url = 'https://www.beyerdynamic.de/media/downloads/Windows_UpdateHub.exe';

// The setup file reports four parts (1.7.0.0), while the package uses three (1.7.0).
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		const {
			groups: [version],
		} = Anthelion.match(versions.product, /^(\d+\.\d+\.\d+)/, 'No product version in the setup');

		return { version };
	},
	urls: [url],
	replace: true,
});
