export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/http-requester/',
		regex: /<span class="notranslate">HTTP Requester (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/http-requester.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/http-requester-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/http-requester/',
	},
});
