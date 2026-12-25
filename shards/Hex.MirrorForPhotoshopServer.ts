export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hex',
		repo: 'mirror-for-photoshop-server',
	},
	urls: [
		'https://github.com/hex/mirror-for-photoshop-server/releases/download/{github.rawTag}/mirror-for-photoshop-server-installer-win-x64.exe',
	],
});
