export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dev.mysql.com/downloads/connector/odbc/',
		regex: /Connector\/ODBC (?<version>(?<line>\d+\.\d+)\.\d+)/i,
	},
	urls: [
		'https://cdn.mysql.com/Downloads/Connector-ODBC/{captures.line}/mysql-connector-odbc-{version}-winx64.msi',
	],
	releaseNotes: { releaseNotesUrl: 'https://dev.mysql.com/doc/relnotes/connector-odbc/en/' },
});
