export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://www.heaventools.com/files/iM6JweUe7IBKC/ResTunerConsole_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.heaventools.com/files/iM6JweUe7IBKC/ResTunerConsole_setup.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.heaventools.com/files/iM6JweUe7IBKC/ResTunerConsole_setup.msi',
		header: 'etag',
	},
	replace: true,
});
