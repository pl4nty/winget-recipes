export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.neatdownloadmanager.com/index.php/en/',
		regex: /setup\sFile[^<]*\(ver (\d+(?:\.\d+)+)\)/i,
	},
	urls: ['https://www.neatdownloadmanager.com/file/NeatDM_setup.exe'],
	replace: true,
});
