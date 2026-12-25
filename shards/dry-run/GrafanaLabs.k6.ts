export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'grafana',
		repo: 'k6',
	},
	urls: [
		'https://github.com/grafana/k6/releases/download/v{version}/k6-v{version}-windows-amd64.msi',
	],
});
