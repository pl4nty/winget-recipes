export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ndblist.info/datamodes.htm',
		regex: /href="index_htm_files\/(?<file>YaNDsetup(?<version>\d+(?:_\d+)+)\.exe)"/i,
	},
	version: '{version|_|.}',
	urls: ['https://www.ndblist.info/index_htm_files/{captures.file}'],
});
