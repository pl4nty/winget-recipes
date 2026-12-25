export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'grafana',
		repo: 'alloy',
	},
	urls: [
		'https://github.com/grafana/alloy/releases/download/v{version}/alloy-installer-windows-amd64.exe',
	],
});
