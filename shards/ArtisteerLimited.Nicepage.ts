export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://nicepage.com/get/windows/'],
		regex: /\/Nicepage-(\d+(?:\.\d+)+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://get.nicepage.com/Nicepage-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
