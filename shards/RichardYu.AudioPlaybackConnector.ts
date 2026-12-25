const owner = 'ysc3839';
const repo = 'AudioPlaybackConnector';

// Tags are three-part (v1.3.1) but upstream PackageVersion is four-part (1.3.1.0).
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({ owner, repo });
		const parts = release.rawTag.replace(/^v/, '').split('.');
		while (parts.length < 4) parts.push('0');
		const base = `https://github.com/${owner}/${repo}/releases/download/${release.rawTag}`;

		return { version: parts.join('.'), data: { base, release } };
	},
	urls: ({ data: { base } }) => [
		{ url: `${base}/AudioPlaybackConnector64.exe`, overrides: { Architecture: 'x64' } },
		{ url: `${base}/AudioPlaybackConnector32.exe`, overrides: { Architecture: 'x86' } },
		{ url: `${base}/AudioPlaybackConnectorARM64.exe`, overrides: { Architecture: 'arm64' } },
		{ url: `${base}/AudioPlaybackConnectorARM.exe`, overrides: { Architecture: 'arm' } },
		{ url: `${base}/AudioPlaybackConnector32.exe`, overrides: { Architecture: 'neutral' } },
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner,
		repo,
		tag: release.rawTag,
	}),
});
