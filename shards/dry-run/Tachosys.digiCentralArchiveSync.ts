export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://tachosys.com/Product/digiCentralArchiveSync',
		regex: /downloads\/ArchiveSync_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://www.prosysdev.com/downloads/ArchiveSync_{version}.exe'],
});
