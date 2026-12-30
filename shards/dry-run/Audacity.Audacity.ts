export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'audacity',
		repo: 'audacity',
		tagRegex: /^Audacity-/,
	},
	version: {
		source: 'display',
	},
	urls: [
		'https://github.com/audacity/audacity/releases/download/{github.rawTag}/audacity-win-{version}-x86_64.msi',
		'https://github.com/audacity/audacity/releases/download/{github.rawTag}/audacity-win-{version}-arm64.msi',
	],
});
