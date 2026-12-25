export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stackrox',
		repo: 'kube-linter',
	},
	urls: ['https://github.com/stackrox/kube-linter/releases/download/v{version}/kube-linter.exe'],
});
