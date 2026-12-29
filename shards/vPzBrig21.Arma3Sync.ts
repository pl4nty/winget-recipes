export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vpzbrig21',
		repo: 'Arma3Sync',
	},
	urls: [
		'https://github.com/vpzbrig21/Arma3Sync/releases/download/v{version}/Arma3Sync-{version}-setup.exe',
	],
});
