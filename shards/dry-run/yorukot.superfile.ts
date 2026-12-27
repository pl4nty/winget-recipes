export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yorukot',
		repo: 'superfile',
	},
	urls: [
		'https://github.com/yorukot/superfile/releases/download/{github.rawTag}/superfile-windows-v{version}-amd64.zip',
		'https://github.com/yorukot/superfile/releases/download/{github.rawTag}/superfile-windows-v{version}-arm64.zip',
	],
	version: 'vv{version}',
});
