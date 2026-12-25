export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://atlaya.capecter.com/atlayaview/en/updates.html',
		regex: /atlayaview\/(?<version>\d+(?:\.\d+)+)\/AtlayaView-Setup-\d+(?:\.\d+)+-fx\.exe/i,
	},
	urls: [
		'https://atlaya.capecter.com/downloads/atlayaview/{version}/AtlayaView-Setup-{version}-fx.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://atlaya.capecter.com/atlayaview/en/updates.html',
	},
});
