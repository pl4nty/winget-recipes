export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['http://smsng.co/easy'],
		regex:
			/downloadcenter\.samsung\.com\/content\/(?<path>SW\/\d+\/\d+\/Easy_Connection_to_Screen-(?<version>\d+(?:\.\d+)+)-win64\.msi)/i,
	},
	urls: [
		{
			url: 'https://downloadcenter.samsung.com/content/{captures.path}',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
