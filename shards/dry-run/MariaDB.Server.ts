export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://downloads.mariadb.org/rest-api/mariadb/all-releases/',
		regex: /\s*\d+\.\d+<\/a>\."\},\s*\{"id":\s*"mariadb-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.mariadb.org/rest-api/mariadb/{version}/mariadb-{version}-winx64.msi'],
});
