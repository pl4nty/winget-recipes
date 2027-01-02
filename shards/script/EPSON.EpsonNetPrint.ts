import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import { isStateMatching } from 'anthelion/helpers';

// The MSI reports 3.3.1.0; winget-pkgs versions have three parts.
const packageIdentifier = 'EPSON.EpsonNetPrint';
const installers = [
	{ url: 'https://download.epson-europe.com/pub/download/6741/epson674100eu.exe', architecture: 'x64' as const },
	{ url: 'https://download.epson-europe.com/pub/download/6741/epson674103eu.exe', architecture: 'x86' as const },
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

	const analysis = await komac.analyzeInstaller({ ...installers[0]!, nestedInstallerMatches: ['Setupx64.msi'] });
	const display =
		analysis.installers.flatMap((i) => i.appsAndFeaturesEntries).find((e) => e.displayVersion)?.displayVersion ??
		analysis.installers.find((i) => i.versions.product)?.versions.product ??
		analysis.versions.product;
	const version = display?.replace(/^(\d+\.\d+\.\d+)\.0$/, '$1');
	if (!version) throw new Error('No version found in the installer');

	return { version, ...update };
});
