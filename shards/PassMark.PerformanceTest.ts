export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.passmark.com/downloads/PerformanceTest_Windows_x86-64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.passmark.com/downloads/PerformanceTest_Windows_ARM.exe',
			overrides: {
				Architecture: 'arm',
			},
		},
		{
			url: 'https://www.passmark.com/downloads/PerformanceTest_Windows_ARM.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.passmark.com/downloads/PerformanceTest_Windows_x86-64.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.passmark.com/products/performancetest/history.php',
	},
	replace: true,
});
