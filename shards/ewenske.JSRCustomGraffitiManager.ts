export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ewenske',
		repo: 'image2graffiti',
	},
	versionRemove: 'V',
	version: '{version}.0',
	urls: [
		'https://github.com/ewenske/image2graffiti/releases/download/{github.rawTag}/JSRCustomGraffitiManager.exe',
	],
});
