export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mislav',
		repo: 'hub',
	},
	urls: [
		'https://github.com/mislav/hub/releases/download/{github.rawTag}/hub-windows-386-{version}.zip',
		'https://github.com/mislav/hub/releases/download/{github.rawTag}/hub-windows-amd64-{version}.zip',
	],
});
