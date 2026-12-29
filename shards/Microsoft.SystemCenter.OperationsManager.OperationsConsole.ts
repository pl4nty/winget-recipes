const installer = {
	url: 'https://download.microsoft.com/download/6314b969-ddb8-42f2-aec0-5c96e8c4630a/SCOM_2025.zip',
	nestedInstallerMatches: ['Console/OMConsole.msi'],
};

// winget-pkgs leaves out the last part of the MSI's version (10.25.10132.0).
export default defineShard({
	strategy: async () => {
		const { installers } = await Anthelion.komac.analyzeInstaller(installer);
		const {
			groups: [version],
		} = Anthelion.match(
			installers[0]?.appsAndFeaturesEntries[0]?.displayVersion,
			/^(\d+\.\d+\.\d+)/,
			'No display version in OMConsole.msi',
		);

		return { version };
	},
	urls: [installer],
	replace: true,
});
