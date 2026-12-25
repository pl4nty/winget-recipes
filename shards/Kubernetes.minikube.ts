export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubernetes',
		repo: 'minikube',
	},
	urls: [
		'https://github.com/kubernetes/minikube/releases/download/{github.rawTag}/minikube-installer.exe',
	],
});
