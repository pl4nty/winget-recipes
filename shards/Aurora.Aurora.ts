// winget-pkgs keeps the release tag's leading v in PackageVersion (v0.8.1), which JSON shards strip.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestRelease({ owner: 'antonpup', repo: 'Aurora' });
		if (!/^v\d+(?:\.\d+)+$/.test(rawTag))
			throw new Error(`Unexpected Aurora release tag ${rawTag}`);

		return { version: rawTag, data: { rawTag } };
	},
	version: ({ data: { rawTag } }) => rawTag,
	urls: ({ data: { rawTag } }) => [
		{
			url: `https://github.com/antonpup/Aurora/releases/download/${rawTag}/Aurora-setup-${rawTag}.exe`,
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: ({ data: { rawTag } }) => ({
		source: 'github',
		owner: 'antonpup',
		repo: 'Aurora',
		tag: rawTag,
	}),
});
