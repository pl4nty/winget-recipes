export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GoogleContainerTools',
		repo: 'skaffold',
	},
	urls: [
		'https://github.com/GoogleContainerTools/skaffold/releases/download/v{version}/skaffold-windows-amd64.exe',
	],
});
