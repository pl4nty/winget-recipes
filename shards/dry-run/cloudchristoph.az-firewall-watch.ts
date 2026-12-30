export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cloudchristoph',
		repo: 'az-firewall-watch',
	},
	urls: [
		'https://github.com/cloudchristoph/az-firewall-watch/releases/download/v{version}/az-firewall-watch.exe',
	],
});
