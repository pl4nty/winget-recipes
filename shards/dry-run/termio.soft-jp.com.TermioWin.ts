export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'soft-jp-com',
		repo: 'termio',
	},
	urls: ['https://github.com/soft-jp-com/termio/releases/download/{version}/TermioWin-Setup.msi'],
});
