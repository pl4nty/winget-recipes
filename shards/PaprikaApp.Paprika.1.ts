export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://s3.us-east-1.amazonaws.com/downloads.paprikaapp.com/windows/v1/PaprikaSetup.msi'],
	state: {
		source: 'response-header',
		url: 'https://s3.us-east-1.amazonaws.com/downloads.paprikaapp.com/windows/v1/PaprikaSetup.msi',
		header: 'etag',
	},
	replace: true,
});
