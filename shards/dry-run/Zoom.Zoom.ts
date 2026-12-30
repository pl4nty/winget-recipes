export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://zoom.us/client/latest/ZoomInstallerFull.msi?archType=x64',
		'https://zoom.us/client/latest/ZoomInstallerFull.msi?archType=winarm64',
	],
});
