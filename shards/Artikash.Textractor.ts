export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Artikash',
		repo: 'Textractor',
	},
	urls: [
		'https://github.com/Artikash/Textractor/releases/download/{github.rawTag}/Textractor-{version}-Setup.exe',
	],
});
