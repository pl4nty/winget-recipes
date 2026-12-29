export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.tachosys.com/Product/TachographFileViewer',
		regex: /downloads\/TachoFileViewer_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://www.prosysdev.com/downloads/TachoFileViewer_{version}.exe'],
});
