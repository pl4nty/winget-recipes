export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'argoproj',
		repo: 'argo-cd',
	},
	urls: [
		'https://github.com/argoproj/argo-cd/releases/download/v{version}/argocd-windows-amd64.exe',
	],
});
