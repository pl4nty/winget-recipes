export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dl.appstreaming.autodesk.com/production/67316f5e79bc48318aa5f7b6bb58243d/73e72ada57b7480280f7a6f4a289729f/full.json',
		path: 'build-version',
	},
	urls: [
		'https://dl.appstreaming.autodesk.com/production/installers/Fusion%20Client%20Downloader.exe',
	],
});
