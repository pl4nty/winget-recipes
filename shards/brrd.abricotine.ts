export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'brrd',
		repo: 'abricotine',
	},
	urls: [
		'https://github.com/brrd/abricotine/releases/download/{github.rawTag}/Abricotine-Setup-{version}.exe',
	],
});
