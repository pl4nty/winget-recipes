export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.baremetalsoft.com/baregrep/',
		regex: /Release (\d+\.\d+[a-z]?) \d{4}-\d{2}-\d{2}/i,
	},
	urls: ['https://www.baremetalsoft.com/baregrep/download.php?p=m'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.baremetalsoft.com/news/index.php',
	},
});
