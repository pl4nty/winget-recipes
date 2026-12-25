export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cutepdf.com/Products/CutePDF/writer.asp',
		regex: /Ver\. (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.cutepdf.com/download/CuteWriter.zip'],
});
