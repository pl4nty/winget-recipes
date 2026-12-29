export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://kubernetes.io/docs/reference/kubectl/',
		regex: /\.io>v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://dl.k8s.io/release/v{version}.0/bin/windows/386/kubectl.exe',
		'https://dl.k8s.io/release/v{version}.0/bin/windows/amd64/kubectl.exe',
		'https://dl.k8s.io/release/v{version}.0/bin/windows/arm64/kubectl.exe',
	],
});
