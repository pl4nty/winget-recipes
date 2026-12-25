export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'colliehq',
		repo: 'collie',
	},
	urls: ['https://github.com/colliehq/collie/releases/download/{github.rawTag}/Collie-Setup.exe'],
});
