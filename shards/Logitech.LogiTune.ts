export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://software.vc.logitech.com/downloads/tune/LogiTuneInstall.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://software.vc.logitech.com/downloads/tune/LogiTuneInstall-arm64.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://software.vc.logitech.com/downloads/tune/LogiTuneInstall.exe',
		header: 'etag',
	},
	replace: true,
});
