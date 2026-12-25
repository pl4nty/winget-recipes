export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://archive.mozilla.org/pub/utilities/profilemanager/',
		regex: /\/profilemanager\/(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://archive.mozilla.org/pub/utilities/profilemanager/{version}/profilemanager.win32.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://archive.mozilla.org/pub/utilities/profilemanager/{version}/',
	},
});
