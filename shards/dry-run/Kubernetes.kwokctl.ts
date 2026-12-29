export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubernetes-sigs',
		repo: 'kwok',
	},
	urls: [
		'https://github.com/kubernetes-sigs/kwok/releases/download/v{version}/kwokctl-windows-amd64.exe',
		'https://github.com/kubernetes-sigs/kwok/releases/download/v{version}/kwokctl-windows-arm64.exe',
	],
});
