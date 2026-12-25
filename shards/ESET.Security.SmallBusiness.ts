export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.eset.com/com/eset/apps/home/esbs/windows/latest/esbs_nt64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://download.eset.com/com/eset/apps/home/esbs/windows/latest/esbs_arm64.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.eset.com/com/eset/apps/home/esbs/windows/latest/esbs_nt64.exe',
		header: 'etag',
	},
	replace: true,
});
