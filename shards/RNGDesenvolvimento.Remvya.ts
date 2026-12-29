export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://remvya.com/en/',
		regex: /Version ([\d.]+) on Windows/i,
	},
	urls: ['https://download.remvya.com/remvya-{version}-windows-instalador.exe'],
});
