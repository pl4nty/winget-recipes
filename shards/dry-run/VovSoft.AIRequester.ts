export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/ai-requester/',
		regex: /<span class="notranslate">AI Requester (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/ai-requester.exe',
		'https://files.vovsoft.com/ai-requester-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/ai-requester/',
	},
});
