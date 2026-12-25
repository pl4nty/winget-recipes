export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubernetes-sigs',
		repo: 'metrics-server',
	},
	urls: [
		'https://github.com/kubernetes-sigs/metrics-server/releases/download/v{version}/metrics-server-windows-amd64.exe',
		'https://github.com/kubernetes-sigs/metrics-server/releases/download/v{version}/metrics-server-windows-arm64.exe',
	],
});
