const installer = {
	url: 'https://download.microsoft.com/download/6314b969-ddb8-42f2-aec0-5c96e8c4630a/SCOM_2025.zip',
	nestedInstallerMatches: ['HelperObjects/amd64/OOMADs.msi'],
};

// The MSI reports 1.1.0, which winget-pkgs writes as 1.1.
export default defineShard({
	strategy: async () => {
		const { installers } = await Anthelion.komac.analyzeInstaller(installer);
		const version = installers[0]?.appsAndFeaturesEntries[0]?.displayVersion;
		if (!version) throw new Error('No display version in OOMADs.msi');

		return { version: version.replace(/^(\d+\.\d+)\.0$/, '$1') };
	},
	urls: [installer],
	replace: true,
});
