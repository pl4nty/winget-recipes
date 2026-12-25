export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://keepersecurity.com/pwd_importer/win32/x64/keeperimport.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://keepersecurity.com/pwd_importer/win32/Win32/keeperimport.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://keepersecurity.com/pwd_importer/win32/x64/keeperimport.exe',
		header: 'etag',
	},
	replace: true,
});
