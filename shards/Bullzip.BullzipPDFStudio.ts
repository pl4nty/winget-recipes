export default defineShard({
	strategy: 'page-match',
	version: { source: 'product' },
	pageMatch: {
		url: 'https://www.bullzip.com/products/stu/',
		regex: /(?<url>https:[^"'\s<>]*\/stu\/Setup_BullzipPdfStudio_[\d_]+\.exe)/i,
	},
	urls: ['{captures.url}'],
	state: { source: 'value', value: '{version}' },
});
