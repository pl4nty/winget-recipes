// Package versions carry the build number from the asset name (e.g. 4.0.x.NNNN); keep upstream order x64, Win32.
const firebird = (major: 3 | 4) =>
	defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestRelease({
				owner: 'FirebirdSQL',
				repo: 'firebird',
				tagRegex: new RegExp(`^v(?=${major}\\.\\d+\\.\\d+$)`),
				sortByVersion: true,
				perPage: 100,
			});

			const assetRegex = /^Firebird-(\d+(?:\.\d+)+)-\d+-(x64|Win32)\.exe$/;
			const order = ['x64', 'Win32'];
			const installers = release.assets
				.map((asset) => ({ url: asset.browser_download_url, match: assetRegex.exec(asset.name) }))
				.filter((asset) => asset.match)
				.sort((a, b) => order.indexOf(a.match![2]!) - order.indexOf(b.match![2]!));
			if (installers.length !== order.length)
				throw new Error(`Expected ${order.length} Windows installers in ${release.rawTag}`);
			const build = installers[0]!.match![1]!;

			return { version: build, data: { installers, release } };
		},
		urls: ({ data: { installers } }) => installers.map((installer) => installer.url),
		releaseNotes: ({ data: { release } }) => ({
			source: 'github',
			owner: 'FirebirdSQL',
			repo: 'firebird',
			tag: release.rawTag,
		}),
	});

export default {
	'FirebirdProject.Firebird.3': firebird(3),
	'FirebirdProject.Firebird.4': firebird(4),
	'FirebirdProject.Firebird.5': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'FirebirdSQL',
			repo: 'firebird',
			method: 'api-sort',
			tagRegex: /^v(?=5\.\d+\.\d+$)/,
			perPage: 100,
			assetRegex: /^Firebird-\d+(?:\.\d+)+-\d+-windows-(?:x86|x64)\.exe$/i,
		},
	}),
};
