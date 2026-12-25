export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://kreutzweb.de/tool-mrc-pdf-kompressor.html',
		regex: /"softwareVersion":\s*"(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: [
		'https://kreutzweb.de/dl/mrc-pdf-kompressor-{version}.zip',
		'https://kreutzweb.de/dl/mrc-pdf-kompressor-setup-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://kreutzweb.de/tool-mrc-pdf-kompressor.html',
	},
});
