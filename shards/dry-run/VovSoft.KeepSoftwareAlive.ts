export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/keep-software-alive/',
		regex: /<span class="notranslate">Keep Software Alive (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://files.vovsoft.com/keep-software-alive.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/keep-software-alive-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/keep-software-alive/',
	},
});
