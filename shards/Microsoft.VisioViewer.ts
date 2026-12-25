export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.microsoft.com/download/D/B/7/DB790874-4414-417F-ADF6-348B29572B9F/visioviewer_4339-1001_x64_en-us.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://download.microsoft.com/download/D/B/7/DB790874-4414-417F-ADF6-348B29572B9F/visioviewer_4339-1001_x86_en-us.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.microsoft.com/download/D/B/7/DB790874-4414-417F-ADF6-348B29572B9F/visioviewer_4339-1001_x64_en-us.exe',
		header: 'etag',
	},
	replace: true,
});
