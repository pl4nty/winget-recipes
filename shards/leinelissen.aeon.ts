export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leinelissen',
		repo: 'aeon',
	},
	urls: [
		'https://github.com/leinelissen/aeon/releases/download/{github.rawTag}/Aeon-{version}.Setup.exe',
	],
});
