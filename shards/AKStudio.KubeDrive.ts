export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubedrive',
		repo: 'kubedrive',
	},
	urls: [
		'https://github.com/kubedrive/kubedrive/releases/download/v{version}/KubeDrive-{version}-x64-setup.exe',
		'https://github.com/kubedrive/kubedrive/releases/download/v{version}/KubeDrive-{version}-arm64-setup.exe',
	],
});
