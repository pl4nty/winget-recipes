export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/wixtrim/files/wixtrim/first%20cut/wixtrim-bin.zip/download',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://sourceforge.net/projects/wixtrim/files/wixtrim/first%20cut/wixtrim-bin.zip/download',
		header: 'etag',
	},
	replace: true,
});
