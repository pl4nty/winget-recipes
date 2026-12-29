export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://aux-zlrkq6pata-ew.a.run.app/desktop-app/files',
		regex: /Stagetimer-(\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: [
		'https://storage.googleapis.com/stagetimer-prod.appspot.com/releases/{version}/Stagetimer-{version}-setup.exe',
	],
});
