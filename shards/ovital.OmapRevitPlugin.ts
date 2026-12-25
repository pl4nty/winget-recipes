export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.ovital.com/pub/?C=M&O=D',
		regex: /href="SetupOmapRevitPluginV(?<build>\d+)\.msi"/i,
	},
	version: {
		source: 'display',
	},
	urls: ['https://download.ovital.com/pub/SetupOmapRevitPluginV{captures.build}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ovital.com/135217-2/',
	},
});
