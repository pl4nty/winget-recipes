export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://learn.microsoft.com/en-us/sql/connect/odbc/download-odbc-driver-for-sql-server',
		regex:
			/Version (?<version>17(?:\.\d+)+) is the latest[\s\S]*?href="(?<x64>[^"]+linkid=\d+)"[^>]*>Download Microsoft ODBC Driver 17 for SQL Server \(x64\)[\s\S]*?href="(?<x86>[^"]+linkid=\d+)"[^>]*>Download Microsoft ODBC Driver 17 for SQL Server \(x86\)/i,
	},
	urls: ['{captures.x64}', '{captures.x86}'],
});
