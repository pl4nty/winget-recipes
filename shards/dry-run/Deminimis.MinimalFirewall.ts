export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deminimis',
		repo: 'minimalfirewall',
	},
	urls: [
		'https://github.com/deminimis/minimalfirewall/releases/download/{github.rawTag}/Minimal.Firewall.exe',
	],
});
