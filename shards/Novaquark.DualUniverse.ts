export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://installer-prod.dualthegame.com/prod/dual-installer.exe'],
	state: {
		source: 'response-header',
		url: 'https://installer-prod.dualthegame.com/prod/dual-installer.exe',
		header: 'etag',
	},
	replace: true,
});
