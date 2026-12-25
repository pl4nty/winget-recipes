export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubernetes-sigs',
		repo: 'kind',
	},
	urls: ['https://github.com/kubernetes-sigs/kind/releases/download/v{version}/kind-windows-amd64'],
});
