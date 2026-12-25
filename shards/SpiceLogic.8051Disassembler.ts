export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.spicelogic.com/Products/8051-disassembler-1',
		regex: /"softwareVersion":\s*"(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://spicelogic.com/download/8051hexExplorer/{version}'],
});
