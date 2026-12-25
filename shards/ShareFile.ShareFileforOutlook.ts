export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://dl.sharefile.com/outlookplugin'],
		regex: /ShareFileForOutlook-v(\d+(?:\.\d+)+)\.exe$/i,
	},
	urls: ['https://dl.sharefile.com/outlookplugin/ShareFileForOutlook-v{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sharefile.com/apps-integrations',
	},
});
