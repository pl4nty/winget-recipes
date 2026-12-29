export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://thisisatestofthevideogamedeliverysystem.sfo2.cdn.digitaloceanspaces.com/SURVEY_PROGRAM_WINDOWS_ENGLISH.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://thisisatestofthevideogamedeliverysystem.sfo2.cdn.digitaloceanspaces.com/SURVEY_PROGRAM_WINDOWS_ENGLISH.exe',
		header: 'etag',
	},
	replace: true,
});
