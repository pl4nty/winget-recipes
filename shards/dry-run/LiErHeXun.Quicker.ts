export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://getquicker.net/download/item/fast_x86',
			'https://getquicker.net/download/item/fast_x64',
		],
		regex: /\.(\d+(?:\.\d+)+)\.msi/i,
	},
});
