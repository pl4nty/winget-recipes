export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rancher-sandbox',
		repo: 'rancher-desktop',
	},
	urls: [
		'https://github.com/rancher-sandbox/rancher-desktop/releases/download/v{version}/Rancher.Desktop.Setup.{version}.msi',
	],
});
