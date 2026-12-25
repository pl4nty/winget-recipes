export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubecolor',
		repo: 'kubecolor',
	},
	urls: [
		'https://github.com/kubecolor/kubecolor/releases/download/{github.rawTag}/kubecolor_{version}_windows_386.zip',
		'https://github.com/kubecolor/kubecolor/releases/download/{github.rawTag}/kubecolor_{version}_windows_amd64.zip',
		'https://github.com/kubecolor/kubecolor/releases/download/{github.rawTag}/kubecolor_{version}_windows_arm64.zip',
	],
});
