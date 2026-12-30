export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/machine-learning-requester/',
		regex: /<span class="notranslate">Machine Learning Requester (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/machine-learning-requester.exe',
		'https://files.vovsoft.com/machine-learning-requester-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/machine-learning-requester/',
	},
});
