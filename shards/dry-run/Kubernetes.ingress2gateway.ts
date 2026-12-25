export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubernetes-sigs',
		repo: 'ingress2gateway',
	},
	urls: [
		'https://github.com/kubernetes-sigs/ingress2gateway/releases/download/v{version}/ingress2gateway_Windows_i386.zip',
		'https://github.com/kubernetes-sigs/ingress2gateway/releases/download/v{version}/ingress2gateway_Windows_x86_64.zip',
		'https://github.com/kubernetes-sigs/ingress2gateway/releases/download/v{version}/ingress2gateway_Windows_arm64.zip',
	],
});
