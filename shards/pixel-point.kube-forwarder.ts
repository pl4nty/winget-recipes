export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pixel-point',
		repo: 'kube-forwarder',
	},
	urls: [
		'https://github.com/pixel-point/kube-forwarder/releases/download/{github.rawTag}/kube-forwarder.exe',
	],
});
