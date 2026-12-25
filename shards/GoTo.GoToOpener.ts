export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://meet.goto.com/openerbinaries/latest/GoToOpenerMultiUser.msi'],
	state: {
		source: 'response-header',
		url: 'https://meet.goto.com/openerbinaries/latest/GoToOpenerMultiUser.msi',
		header: 'etag',
	},
	replace: true,
});
