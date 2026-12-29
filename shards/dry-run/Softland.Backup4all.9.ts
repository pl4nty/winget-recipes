export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.backup4all.com/updatecheck/AAAA-BBBB-CCCC-DDDD-EEEE-FFFF-B4A9-3333',
		regex: /b(\d+)asetup-9\.exe/i,
	},
	urls: ['https://download.backup{version}all.com/download/setup/b{version}asetup-9.exe'],
});
