export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.ivideon.com/downloads/',
		regex: /IvideonClient_(\d+(?:\.\d+)+)_win64_setup\.exe/i,
	},
	urls: [
		'https://updates.iv-cdn.com/bundles/ivideon_client/{version}/IvideonClient_{version}_win64_setup.exe',
	],
});
