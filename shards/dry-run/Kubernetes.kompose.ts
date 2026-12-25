export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubernetes',
		repo: 'kompose',
	},
	urls: [
		'https://github.com/kubernetes/kompose/releases/download/v{version}/kompose-windows-amd64.exe',
	],
});
