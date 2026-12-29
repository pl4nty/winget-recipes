// Upstream keeps the leading "v" in PackageVersion (v4.0.0-beta.12), which Anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'IridiumIO',
			repo: 'CompactGUI',
		});
		const base = `https://github.com/IridiumIO/CompactGUI/releases/download/${rawTag}`;

		return { version: rawTag, data: { base, rawTag } };
	},
	version: ({ data: { rawTag } }) => rawTag,
	urls: ({ data: { base } }) => [
		{ url: `${base}/CompactGUI.exe`, overrides: { Architecture: 'x64' } },
		{ url: `${base}/CompactGUI.arm64.exe`, overrides: { Architecture: 'arm64' } },
	],
	releaseNotes: ({ data: { rawTag } }) => ({
		source: 'github',
		owner: 'IridiumIO',
		repo: 'CompactGUI',
		tag: rawTag,
	}),
});
