export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://learn.microsoft.com/en-us/windows/msix/packaging-tool/tool-overview',
		regex:
			/"(?<url>https:\/\/download\.microsoft\.com\/download\/[^"]*\/MSIXPackagingtoolv(?<version>\d+(?:\.\d+)+)\.msixbundle)"/i,
	},
	urls: ['{captures.url}'],
	releaseNotes: {
		releaseNotesUrl:
			'https://learn.microsoft.com/en-us/windows/msix/packaging-tool/release-notes/history',
	},
});
