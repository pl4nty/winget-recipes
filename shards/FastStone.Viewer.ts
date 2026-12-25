export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.faststone.org/FSViewerDownload.htm',
		regex: /FastStone Image Viewer (?<version>\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.faststonesoft.net/DN/FSViewerSetup{version|.|}.exe'],
});
