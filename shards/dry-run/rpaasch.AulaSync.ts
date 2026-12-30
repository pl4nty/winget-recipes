export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rpaasch',
		repo: 'AulaSync',
	},
	urls: [
		'https://github.com/rpaasch/AulaSync/releases/download/v{version}/AulaSync-Setup.exe',
		'https://github.com/rpaasch/AulaSync/releases/download/v{version}/AulaSync.exe',
	],
});
