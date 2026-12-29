export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://updates.iv-cdn.com/bundles/bundles.json',
		regex: /IvideonClient_(\d+(?:[._]\d+)+)_win64_setup\.exe/i,
	},
	urls: [
		'https://updates.iv-cdn.com/bundles/ivideon_client/{version}/IvideonClient_{version}_win64_setup.exe',
	],
});
