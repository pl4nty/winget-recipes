export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LempereurTom',
		repo: 'hatchling',
	},
	urls: [
		'https://github.com/LempereurTom/hatchling/releases/download/v{version}/Hatchling-{version}-x64-setup.exe',
	],
});
