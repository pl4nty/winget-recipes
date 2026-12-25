export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jpwcguy',
		repo: 'Bytifi',
	},
	urls: ['https://github.com/jpwcguy/Bytifi/releases/download/{github.rawTag}/bytifi.exe'],
});
