// The installer has no DisplayVersion, and its product version is 11.0.0.0 for 11.0.0.
const packageIdentifier = 'Heroku.HerokuCLI';
const url = 'https://cli-assets.heroku.com/channels/stable/heroku-x64.exe';

export default defineShard({
	strategy: async () => {
		const response = await fetch(url, { method: 'HEAD' });
		const state = response.headers.get('etag');
		if (!response.ok || !state) throw new Error(`No etag for ${url} (${response.status})`);
		// Dry runs must reach the analysis below, because the raw version is not the package version.
		const dryRun = process.argv.includes('--dry-run');
		if (!dryRun && (await Anthelion.isStateMatching({ packageIdentifier, state }))) {
			return { version: { source: 'product' }, data: { state } };
		}

		const analysis = await Anthelion.komac.analyzeInstaller(url);
		const version = analysis.versions.product?.replace(/^(\d+\.\d+\.\d+)\.0$/, '$1');
		if (!version) throw new Error('No version found in the installer');

		return { version, data: { state } };
	},
	urls: [url],
	state: ({ data: { state } }) => state,
	// The URL is not versioned, so a changed file replaces the manifest even when its version stays the same.
	replace: true,
	skipPrCheck: true,
});
