import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

const name = 'Microsoft.VCLibs.140.00.UWPDesktop';

export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'microsoft',
		repo: 'winget-cli',
		useLatestEndpoint: true,
		assetRegex: '^DesktopAppInstaller_Dependencies\\.zip$',
	});
	const [url] = release.urls();

	// The zip's directory lists the packages as <architecture>/<name>_<version>_<architecture>.appx.
	const response = await fetch(url!);
	if (!response.ok) throw new Error(`${url} returned ${response.status}`);
	const zip = Buffer.from(await response.arrayBuffer()).toString('latin1');
	const packages = new Map(
		[...zip.matchAll(/(x64|x86|arm64|arm)\/([\w.]+?)_([\d.]+)_\1\.appx/g)]
			.filter(([, , packageName]) => packageName === name)
			.map(([, architecture, , version]) => [architecture as 'x64' | 'x86' | 'arm64' | 'arm', version!]),
	);
	const version = packages.get('x64');
	if (!version) throw new Error(`No x64 ${name} package in ${url}`);

	return {
		version,
		urls: () =>
			[...packages.keys()].map((architecture) => ({
				url: url!,
				architecture,
				nestedInstallerMatches: [`${architecture}/${name}_`],
			})),
	};
});
