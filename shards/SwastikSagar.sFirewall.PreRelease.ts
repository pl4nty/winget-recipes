export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'swastiksagar',
		repo: 'sfirewall',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/swastiksagar/sfirewall/releases/download/{github.rawTag}/sFirewall.exe',
	],
});
