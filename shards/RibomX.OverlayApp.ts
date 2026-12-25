export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RibomX',
		repo: 'overlay-app',
	},
	urls: ['https://github.com/RibomX/overlay-app/releases/download/v{version}/OverlayApp-Setup.exe'],
});
