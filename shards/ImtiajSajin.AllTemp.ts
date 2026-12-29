export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Imtiaj-Sajin',
		repo: 'all-temp',
	},
	urls: [
		'https://github.com/Imtiaj-Sajin/all-temp/releases/download/v{version}/AllTemp-Setup.exe',
	],
});
