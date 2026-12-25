export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dev47apps',
		repo: 'droidcam-obs-client',
		tagRegex: /^droidcam-/,
	},
	urls: [
		'https://github.com/dev47apps/droidcam-obs-client/releases/download/{github.rawTag}/DroidCam.Client.{version}.exe',
	],
});
