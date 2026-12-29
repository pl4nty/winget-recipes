// winget-pkgs versions are the major version only (50), while the installer reports e.g. 51.0.2.0.
const packageIdentifier = 'FlashPeak.Slimjet';
const installers = [
	'https://www.slimjetbrowser.com/release/sjtsetup_x64.exe',
	'https://www.slimjetbrowser.com/release/sjtsetup_x86.exe',
];

export default defineShard({
	strategy: async () => {
		const response = await fetch(installers[0]!, { method: 'HEAD' });
		const state = response.headers.get('last-modified');
		if (!response.ok || !state)
			throw new Error(`No last-modified for ${installers[0]} (${response.status})`);
		// Dry runs must reach the analysis below, because the raw version is not the package version.
		const dryRun = process.argv.includes('--dry-run');
		if (!dryRun && (await Anthelion.isStateMatching({ packageIdentifier, state }))) {
			return { version: { source: 'product' }, data: { state } };
		}

		const analysis = await Anthelion.komac.analyzeInstaller(installers[0]!);
		const display =
			analysis.installers[0]?.appsAndFeaturesEntries[0]?.displayVersion ??
			analysis.versions.product;
		const version = /^\d+/.exec(display ?? '')?.[0];
		if (!version) throw new Error('No version found in the installer');

		return { version, data: { state } };
	},
	urls: installers,
	state: ({ data: { state } }) => state,
	// The URL is not versioned, so a changed file replaces the manifest even when its version stays the same.
	replace: true,
	skipPrCheck: true,
});
