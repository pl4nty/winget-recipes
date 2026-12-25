export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dev47apps',
		repo: 'droidcam-obs-plugin',
	},
	urls: [
		'https://github.com/dev47apps/droidcam-obs-plugin/releases/download/{version}/DroidCamOBS.Setup.{version}.exe',
	],
});
