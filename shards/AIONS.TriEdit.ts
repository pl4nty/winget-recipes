export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aionstech',
		repo: 'homebrew-tap',
		tagRegex: /^triedit-v/,
	},
	urls: [
		'https://github.com/aionstech/homebrew-tap/releases/download/{github.rawTag}/TriEdit-Setup.msi',
	],
});
