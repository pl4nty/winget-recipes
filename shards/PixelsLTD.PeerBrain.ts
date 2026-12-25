export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PeerBrain',
		repo: 'gui-client',
	},
	urls: ['https://github.com/PeerBrain/gui-client/releases/download/{github.rawTag}/peerbrain.exe'],
});
