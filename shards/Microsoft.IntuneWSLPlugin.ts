const url =
	'https://github.com/microsoft/shell-intune-samples/raw/refs/heads/master/Linux/WSL/IntuneWSLPluginInstaller/IntuneWSLPluginInstaller.msi';

// The MSI reports 1.25.04.0, which winget-pkgs writes as 1.25.4.0.
export default defineShard({
	strategy: async () => {
		const { installers } = await Anthelion.komac.analyzeInstaller(url);
		const version = installers[0]?.appsAndFeaturesEntries[0]?.displayVersion;
		if (!version) throw new Error(`No display version in ${url}`);

		return { version: version.split('.').map(Number).join('.') };
	},
	urls: [url],
	replace: true,
});
