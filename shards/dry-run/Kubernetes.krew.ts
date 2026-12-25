export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubernetes-sigs',
		repo: 'krew',
	},
	urls: ['https://github.com/kubernetes-sigs/krew/releases/download/v{version}/krew.exe'],
});
