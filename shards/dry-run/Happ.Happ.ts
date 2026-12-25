export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Happ-proxy',
		repo: 'happ-desktop',
	},
	urls: [
		'https://github.com/Happ-proxy/happ-desktop/releases/download/{version}/setup-Happ.x64.exe',
	],
});
