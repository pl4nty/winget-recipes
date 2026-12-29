// winget-pkgs keeps the tag's v prefix (v0.1.13), which Anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({ owner: 'nstr-dev', repo: 'igitt' });

		return { version: release.rawTag, data: { release } };
	},
	version: ({ data: { release } }) => release.rawTag,
	urls: ({ data: { release } }) => [
		`https://github.com/nstr-dev/igitt/releases/download/${release.rawTag}/igitt-setup-windows-amd64-${release.rawTag}.exe`,
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'nstr-dev',
		repo: 'igitt',
		tag: release.rawTag,
	}),
});
