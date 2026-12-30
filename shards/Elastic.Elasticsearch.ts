export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.elastic.co/guide/en/elasticsearch/reference/7.16/release-notes-7.16.3.html',
		regex: /\s*version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://artifacts.elastic.co/downloads/elasticsearch/elasticsearch-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.elastic.co/guide/en/elasticsearch/reference/7.16/release-notes-{version}.html',
	},
});
