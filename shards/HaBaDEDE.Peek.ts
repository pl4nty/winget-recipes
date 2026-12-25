export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Harukafly',
		repo: 'Peek',
	},
	urls: ['https://github.com/Harukafly/Peek/releases/download/{github.rawTag}/Peek.exe'],
});
