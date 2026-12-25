export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kevingosse',
		repo: 'ClipPing',
	},
	urls: ['https://github.com/kevingosse/ClipPing/releases/download/v{version}/ClipPing-Setup.exe'],
});
