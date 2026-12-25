export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BuildIso',
		repo: 'BuildIso',
	},
	urls: ['https://github.com/BuildIso/BuildIso/releases/download/{github.rawTag}/BuildIso.exe'],
});
