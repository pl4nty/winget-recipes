// Upstream PackageVersion keeps the tag's leading v (v1.0.1), which JSON shards strip.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'UsernameIsNotAvailiable',
			repo: 'whatthefile',
		});
		if (!/^v\d+(?:\.\d+)+$/.test(release.rawTag))
			throw new Error(`Unexpected WhatTheFile tag ${release.rawTag}`);

		return { version: release.rawTag, data: { release } };
	},
	version: ({ data: { release } }) => release.rawTag,
	urls: ({ data: { release } }) => [
		`https://github.com/UsernameIsNotAvailiable/whatthefile/releases/download/${release.rawTag}/whatthefile.exe`,
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'UsernameIsNotAvailiable',
		repo: 'whatthefile',
		tag: release.rawTag,
	}),
});
