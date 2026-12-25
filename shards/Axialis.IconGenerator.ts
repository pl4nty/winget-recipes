export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.axialis.com/download/ig.html',
		regex: /var j1v = "(\d+\.\d+)"/i,
	},
	urls: [
		{
			url: 'https://www.axialis.com/downloads/IconGenerator-Free-{version|.|-}-32-bit-Multi.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.axialis.com/downloads/IconGenerator-Free-{version|.|-}-64-bit-Multi.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
