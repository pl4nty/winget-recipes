export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://wwwnaturalreaderscom.s3.amazonaws.com/software/naturalreader16.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://wwwnaturalreaderscom.s3.amazonaws.com/software/naturalreader16.msi',
		header: 'etag',
	},
	replace: true,
});
