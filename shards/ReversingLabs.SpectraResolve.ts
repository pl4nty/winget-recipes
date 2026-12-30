export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	pageMatch: {
		url: 'https://docs.secure.software/downloads/',
		regex: /\/rlResolve(\d+)-Windows-x64\.zip/i,
	},
	urls: ['https://downloads.secure.software/rlResolve{version}-Windows-x64.zip'],
});
