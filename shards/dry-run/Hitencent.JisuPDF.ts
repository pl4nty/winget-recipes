export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://jisupdf.com/zh-cn/pdf-reader.html',
		regex: /dl\.jisupdf\.com\/jisupdf_setup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://dl.jisupdf.com/jisupdf_setup_{version}.exe'],
});
