export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'omushpapa',
		repo: 'sorter',
	},
	urls: [
		'https://github.com/omushpapa/sorter/releases/download/{github.rawTag}/Sorter_{github.rawTag}_W10_x64.exe',
	],
});
