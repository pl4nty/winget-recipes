export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'therealpaulgg',
		repo: 'ssh-sync',
	},
	urls: [
		'https://github.com/therealpaulgg/ssh-sync/releases/download/{github.rawTag}/ssh-sync-setup-amd64.exe',
		'https://github.com/therealpaulgg/ssh-sync/releases/download/{github.rawTag}/ssh-sync-setup-arm64.exe',
	],
	version: 'vv{version}',
});
