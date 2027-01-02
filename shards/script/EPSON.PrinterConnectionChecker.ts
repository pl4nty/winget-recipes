import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import { isStateMatching } from 'anthelion/helpers';

// The MSI reports 3.4.3.0; the latest winget-pkgs version has three parts.
const packageIdentifier = 'EPSON.PrinterConnectionChecker';
const installers = [
	{ url: 'https://download.epson-europe.com/pub/download/6777/epson677705eu.exe', nestedInstallerMatches: ['Data/Setup.msi'] },
];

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
	const display =
		analysis.installers.flatMap((i) => i.appsAndFeaturesEntries).find((e) => e.displayVersion)?.displayVersion ??
		analysis.installers.find((i) => i.versions.product)?.versions.product ??
		analysis.versions.product;
	const version = display?.replace(/^(\d+\.\d+\.\d+)\.0$/, '$1');
	if (!version) throw new Error('No version found in the installer');

	return { version, ...update };
});
