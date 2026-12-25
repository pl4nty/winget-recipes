export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'psf',
		repo: 'black',
	},
	urls: ['https://github.com/psf/black/releases/download/{version}/black_windows.exe'],
});
