const assetRegex = /^qView-nightly-Windows_(32|64|arm64)-(\d{4}-\d{2}-\d{2}\.\d+)\.zip$/;
const archOrder = ['32', '64', 'arm64'];

export default {
	'jurplel.qView': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'jurplel',
			repo: 'qView',
		},
		urls: [
			'https://github.com/jurplel/qView/releases/download/{github.rawTag}/qView-{version}-win32.exe',
			'https://github.com/jurplel/qView/releases/download/{github.rawTag}/qView-{version}-win64.exe',
			'https://github.com/jurplel/qView/releases/download/{github.rawTag}/qView-{version}-winarm64.exe',
		],
	}),
	// Nightly builds are republished under the fixed `nightly` tag, so the version
	// comes from the asset names (qView-nightly-Windows_64-2025-10-11.1.zip).
	'jurplel.qView.Nightly': defineShard({
		strategy: async () => {
			const release = await Anthelion.getReleaseByTag({
				owner: 'jurplel',
				repo: 'qView',
				tag: 'nightly',
			});

			const assets = release.assets
				.filter((asset) => assetRegex.test(asset.name))
				.sort(
					(a, b) =>
						archOrder.indexOf(Anthelion.match(a.name, assetRegex).groups[0]) -
						archOrder.indexOf(Anthelion.match(b.name, assetRegex).groups[0]),
				);
			if (assets.length === 0) {
				throw new Error('No Windows nightly assets found');
			}

			const build = Anthelion.match(assets[0]!.name, assetRegex).groups[1];
			const version = build.replaceAll('-', '.');

			return { version, data: { assets, build } };
		},
		urls: ({ data: { assets, build } }) =>
			assets.map((asset) => ({
				url: asset.browser_download_url,
				nestedInstallerMatches: [`qView-nightly-${build}.exe`],
			})),
		releaseNotes: {
			source: 'github',
			owner: 'jurplel',
			repo: 'qView',
			tag: 'nightly',
		},
	}),
};
