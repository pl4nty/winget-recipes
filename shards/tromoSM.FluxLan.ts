export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tromoSM',
		repo: 'FluxLAN',
	},
	urls: ['https://github.com/tromoSM/FluxLAN/releases/download/v{version}/FluxLAN-Windows.exe'],
});
