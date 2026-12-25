export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '8051Enthusiast',
		repo: 'biodiff',
	},
	urls: [
		'https://github.com/8051Enthusiast/biodiff/releases/download/{github.rawTag}/biodiff-windows-{version}.zip',
	],
});
