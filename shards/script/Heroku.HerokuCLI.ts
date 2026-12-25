import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import { isStateMatching } from 'anthelion/helpers';

// The installer has no DisplayVersion, and its product version is 11.0.0.0 for 11.0.0.
const packageIdentifier = 'Heroku.HerokuCLI';
const installers = [{ url: 'https://cli-assets.heroku.com/channels/stable/heroku-x64.exe' }];

export default defineShard(async () => {
	const response = await fetch(installers[0]!.url, { method: 'HEAD' });
	const state = response.headers.get('etag');
	if (!response.ok || !state) throw new Error(`No etag for ${installers[0]!.url} (${response.status})`);
	// The URL is not versioned, so a changed file replaces the manifest even when its version stays the same.
	const update = { urls: () => installers, state, replace: true, skipPrCheck: true };
	// Dry runs must reach the analysis below, because the raw version is not the package version.
	const dryRun = process.argv.includes('--dry-run');
	if (!dryRun && (await isStateMatching({ packageIdentifier, state }))) {
		return { version: { source: 'product' }, ...update };
	}

	const analysis = await komac.analyzeInstaller(installers[0]!);
	const version = analysis.versions.product?.replace(/^(\d+\.\d+\.\d+)\.0$/, '$1');
	if (!version) throw new Error('No version found in the installer');

	return { version, ...update };
});
