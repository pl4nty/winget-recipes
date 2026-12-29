export default {
	// Tags are v1.1.8.2609; asset names use the first three parts without dots
	// (numere-win-v118_x64.exe).
	'NumeRe.NumeRe': defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestReleaseFromRedirect({
				owner: 'numere-org',
				repo: 'NumeRe',
			});

			const {
				groups: [major, minor, patch],
			} = Anthelion.match(release.rawTag, /^v?(\d+)\.(\d+)\.(\d+)(?:\.\d+)?$/);
			const version = release.rawTag.replace(/^v/, '');
			const short = `${major}${minor}${patch}`;

			return { version, data: { release, short } };
		},
		urls: ({ data: { release, short } }) => [
			`https://github.com/numere-org/NumeRe/releases/download/${release.rawTag}/numere-win-v${short}_x64.exe`,
		],
		releaseNotes: ({ data: { release } }) => ({
			source: 'github',
			owner: 'numere-org',
			repo: 'NumeRe',
			tag: release.rawTag,
		}),
	}),
	// Tags are v1.1.8.2609; asset names use the first three parts without dots
	// (numere-win-v118_x64-portable.exe).
	'NumeRe.NumeRe.Portable': defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestReleaseFromRedirect({
				owner: 'numere-org',
				repo: 'NumeRe',
			});

			const {
				groups: [major, minor, patch],
			} = Anthelion.match(release.rawTag, /^v?(\d+)\.(\d+)\.(\d+)(?:\.\d+)?$/);
			const version = release.rawTag.replace(/^v/, '');
			const short = `${major}${minor}${patch}`;

			return { version, data: { release, short } };
		},
		urls: ({ data: { release, short } }) => [
			`https://github.com/numere-org/NumeRe/releases/download/${release.rawTag}/numere-win-v${short}_x64-portable.exe`,
		],
		releaseNotes: ({ data: { release } }) => ({
			source: 'github',
			owner: 'numere-org',
			repo: 'NumeRe',
			tag: release.rawTag,
		}),
	}),
};
