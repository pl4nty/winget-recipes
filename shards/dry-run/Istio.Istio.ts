export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'istio',
		repo: 'istio',
	},
	urls: [
		'https://github.com/istio/istio/releases/download/{version}/istio-{version}-win-amd64.zip',
	],
});
