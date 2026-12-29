export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.envi-met.info/doku.php?id=apps:updates',
		regex: /\s*version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.envi-met.info/public/files/stable/ENVImet_recent_setup.exe'],
});
