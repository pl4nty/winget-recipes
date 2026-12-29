export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.exr-io.com/',
		regex: /href="(?<path>\/[^"]*\/)Exr-IO_(?<version>\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: ['https://www.exr-io.com{captures.path}Exr-IO_{version}.exe'],
});
