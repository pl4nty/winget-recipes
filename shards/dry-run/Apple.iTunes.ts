export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.apple.com/itunes/download/win32',
			'https://www.apple.com/itunes/download/win64',
		],
		regex: /\/itunes12\/\d+-\d+-(\d{8})-[0-9a-f-]+\/iTunes(?:64)?Setup\.exe$/i,
	},
	version: {
		source: 'product',
	},
});
