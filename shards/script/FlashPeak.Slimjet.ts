import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import { isStateMatching } from 'anthelion/helpers';

// winget-pkgs versions are the major version only (50), while the installer reports e.g. 51.0.2.0.
const packageIdentifier = 'FlashPeak.Slimjet';
const installers = [
	{ url: 'https://www.slimjetbrowser.com/release/sjtsetup_x64.exe' },
	{ url: 'https://www.slimjetbrowser.com/release/sjtsetup_x86.exe' },
];

export default defineShard(async () => {
	const response = await fetch(installers[0]!.url, { method: 'HEAD' });
	const state = response.headers.get('last-modified');
	if (!response.ok || !state) throw new Error(`No last-modified for ${installers[0]!.url} (${response.status})`);
	// The URL is not versioned, so a changed file replaces the manifest even when its version stays the same.
	const update = { urls: () => installers, state, replace: true, skipPrCheck: true };
	// Dry runs must reach the analysis below, because the raw version is not the package version.
	const dryRun = process.argv.includes('--dry-run');
	if (!dryRun && (await isStateMatching({ packageIdentifier, state }))) {
		return { version: { source: 'product' }, ...update };
	}

	const analysis = await komac.analyzeInstaller(installers[0]!);
	const display = analysis.installers[0]?.appsAndFeaturesEntries[0]?.displayVersion ?? analysis.versions.product;
	const version = /^\d+/.exec(display ?? '')?.[0];
	if (!version) throw new Error('No version found in the installer');

	return { version, ...update };
});
