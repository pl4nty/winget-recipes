export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yermak',
		repo: 'AudioBookConverter',
		tagRegex: /^v?ersion_/,
	},
	urls: [
		'https://github.com/yermak/AudioBookConverter/releases/download/{github.rawTag}/AudioBookConverter-All-Users-{version}.msi',
		'https://github.com/yermak/AudioBookConverter/releases/download/{github.rawTag}/AudioBookConverter-Single-User-{version}.msi',
	],
});
