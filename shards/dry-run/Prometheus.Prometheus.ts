export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'prometheus',
		repo: 'prometheus',
	},
	urls: [
		'https://github.com/prometheus/prometheus/releases/download/v{version}/prometheus-{version}.windows-386.zip',
		'https://github.com/prometheus/prometheus/releases/download/v{version}/prometheus-{version}.windows-amd64.zip',
		'https://github.com/prometheus/prometheus/releases/download/v{version}/prometheus-{version}.windows-arm64.zip',
	],
});
