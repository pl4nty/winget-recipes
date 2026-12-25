export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenShot',
		repo: 'openshot-qt',
	},
	urls: [
		'https://github.com/OpenShot/openshot-qt/releases/download/v{version}/OpenShot-v{version}-x86.exe',
		'https://github.com/OpenShot/openshot-qt/releases/download/v{version}/OpenShot-v{version}-x86_64.exe',
	],
});
