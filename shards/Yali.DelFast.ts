export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'TheYali1',
			repo: 'DelFast',
			tagRegex: /^v/,
		});
		// Upstream pads the tag (v1.2) to four parts (1.2.0.0).
		const parts = release.rawTag.replace(/^v/i, '').split('.');
		while (parts.length < 4) parts.push('0');
		const version = parts.join('.');

		return { version, data: { release } };
	},
	urls: ({ data: { release } }) => [
		`https://github.com/TheYali1/DelFast/releases/download/${release.rawTag}/DelFast.exe`,
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'TheYali1',
		repo: 'DelFast',
		tag: release.rawTag,
	}),
});
