export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'myagmb28Dev',
		repo: 'WindexBar',
	},
	urls: [
		'https://github.com/myagmb28Dev/WindexBar/releases/download/{github.rawTag}/WindexBarSetup.exe',
	],
});
