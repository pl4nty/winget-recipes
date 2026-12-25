export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lapce',
		repo: 'lapce',
	},
	urls: ['https://github.com/lapce/lapce/releases/download/v{version}/Lapce-windows.msi'],
});
