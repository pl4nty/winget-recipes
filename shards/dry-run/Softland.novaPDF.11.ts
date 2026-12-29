export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.novapdf.com/update-check.html?key=AAAA-BBBB-CCCC-DDDD-EEEE-FFFF-BD11-A111',
		regex: /novapdf-(\d+)\.exe/i,
	},
	urls: ['https://download.novapdf.com/download/setup/novapdf-{version}.exe'],
});
