export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DNSCrypt',
		repo: 'SimpleDnsCrypt',
	},
	urls: [
		'https://github.com/DNSCrypt/SimpleDnsCrypt/releases/download/{github.rawTag}/SimpleDNSCrypt64.msi',
		'https://github.com/DNSCrypt/SimpleDnsCrypt/releases/download/{github.rawTag}/SimpleDNSCrypt.msi',
	],
});
