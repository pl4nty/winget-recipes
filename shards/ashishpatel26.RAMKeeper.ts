export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ashishpatel26',
		repo: 'RAMKeeper',
	},
	urls: [
		'https://github.com/ashishpatel26/RAMKeeper/releases/download/{github.rawTag}/RAMKeeper.exe',
	],
});
