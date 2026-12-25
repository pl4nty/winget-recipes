export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.romcenter.com/downloadpage/',
		regex: /downloadfile\.php\?file=romcenter32_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.romcenter.com/download/romcenter32_{version}.exe'],
});
