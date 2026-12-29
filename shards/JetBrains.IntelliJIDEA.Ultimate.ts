export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=IIU&latest=true&type=release',
		path: 'IIU.0.version',
	},
	urls: [
		'https://download.jetbrains.com/idea/idea-{version}.exe',
		'https://download.jetbrains.com/idea/idea-{version}-aarch64.exe',
	],
	releaseNotes: {
		source: 'json',
		sourceUrl:
			'https://data.services.jetbrains.com/products/releases?code=IIU&latest=true&type=release',
		path: 'IIU.0.whatsnew',
		nestedSource: 'html',
		cleanup: false,
		releaseNotesUrl: '{data.IIU.0.notesLink}',
	},
});
