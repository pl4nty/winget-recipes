export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://sourceforge.net/projects/sumsie/files/Bin/Sumsie.msi/download'],
	state: {
		source: 'response-header',
		url: 'https://sourceforge.net/projects/sumsie/files/Bin/Sumsie.msi/download',
		header: 'last-modified',
	},
	replace: true,
});
