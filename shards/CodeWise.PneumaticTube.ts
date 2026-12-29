// Tags are v<major>.<minor>[.<patch>]; upstream PackageVersion is padded to four parts (1.8 -> 1.8.0.0).
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({ owner: 'hartez', repo: 'PneumaticTube' });
		const parts = release.rawTag.replace(/^v/, '').split('.');
		if (parts.length > 4 || parts.some((part) => !/^\d+$/.test(part)))
			throw new Error(`Unexpected PneumaticTube tag ${release.rawTag}`);
		while (parts.length < 4) parts.push('0');

		return { version: parts.join('.'), data: { release } };
	},
	urls: ({ data: { release } }) => [
		`https://github.com/hartez/PneumaticTube/releases/download/${release.rawTag}/PneumaticTube.zip`,
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'hartez',
		repo: 'PneumaticTube',
		tag: release.rawTag,
	}),
});
