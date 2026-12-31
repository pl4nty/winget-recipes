export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.securesafe.com/downloads',
		regex: /securesafe-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://app.securesafe.com/app/download/securesafe-{version}.exe',
			overrides: {
				// x86 app, but the burn bundle always installs Dokan_x64.msi
				Architecture: 'x64',
			},
		},
	],
});
