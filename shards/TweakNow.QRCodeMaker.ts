export default defineShard({
	strategy: 'page-match',
	version: { source: 'product' },
	pageMatch: {
		url: 'https://www.tweaknow.com/FastQRCodeMaker.php',
		regex: /(?<url>[^"'\s<>]*QRCodeMaker[\d._-]+\.exe)/i,
	},
	urls: ['{captures.url}'],
	state: { source: 'value', value: '{version}' },
});
