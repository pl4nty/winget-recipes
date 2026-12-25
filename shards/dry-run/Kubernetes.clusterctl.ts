export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubernetes-sigs',
		repo: 'cluster-api',
	},
	urls: [
		'https://github.com/kubernetes-sigs/cluster-api/releases/download/v{version}/clusterctl-windows-amd64.exe',
	],
});
