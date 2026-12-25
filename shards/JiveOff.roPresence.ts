export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JiveOff',
		repo: 'roPresence',
	},
	urls: ['https://github.com/JiveOff/roPresence/releases/download/{github.rawTag}/Setup.exe'],
});
