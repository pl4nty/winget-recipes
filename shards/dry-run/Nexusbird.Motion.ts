export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'usemotion',
		repo: 'desktopapp',
	},
	urls: [
		'https://github.com/usemotion/desktopapp/releases/download/{version}/motion-{version}.x64.msix',
	],
});
