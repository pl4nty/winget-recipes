export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.family-historian.co.uk/download/family-historian-7'],
		regex: /install_fh(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://downloads2.family-historian.co.uk/?s3=install_fh{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
