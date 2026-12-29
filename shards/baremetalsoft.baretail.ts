export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.baremetalsoft.com/baretail/',
		regex: /Release (?<version>\d+\.\d+[a-z]?) \d{4}-\d{2}-\d{2}/i,
	},
	urls: [
		{
			url: 'https://www.baremetalsoft.com/baretail/download.php?p=m',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.baremetalsoft.com/news/index.php',
	},
});
