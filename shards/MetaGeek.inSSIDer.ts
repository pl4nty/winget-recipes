const url =
	'https://metageek-desktop.nyc3.digitaloceanspaces.com/Installers/inSSIDerLitePlus/inSSIDerSetup.exe';

// The setup file adds a build number to its version (5.6.1+8), which the package leaves out.
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		const {
			groups: [version],
		} = Anthelion.match(versions.product, /^(\d+(?:\.\d+)+)/, 'No product version in the setup');

		return { version };
	},
	urls: [url],
	replace: true,
});
