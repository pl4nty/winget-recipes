const url = 'https://www.forensit.com/Downloads/Transwiz.msi';

// forensit.com answers 403 to plain fetch requests, headers included, so the version comes from the
// MSI that komac downloads. The file is small (3 MB) and its URL never changes.
export default defineShard({
	strategy: async () => {
		const analysis = await Anthelion.komac.analyzeInstaller(url);
		const nested = analysis.installers[0];
		const version =
			analysis.versions.product ??
			nested?.versions.product ??
			nested?.appsAndFeaturesEntries.find((entry) => entry.displayVersion)?.displayVersion;
		if (!version) throw new Error('No version found in Transwiz.msi');

		return { version };
	},
	urls: [url],
	replace: true,
});
