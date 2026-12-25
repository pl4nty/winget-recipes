export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oracle.com/database/sqldeveloper/technologies/download/',
		regex: /\/sqldeveloper-(?<version>(?<release>\d+\.\d+)\.\d+)\.(?<build>\d+\.\d+)-x64\.zip/i,
	},
	urls: [
		{
			url: 'https://download.oracle.com/otn_software/java/sqldeveloper/sqldeveloper-{version}.{captures.build}-x64.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.oracle.com/tools/sqldev/sqldev-relnotes-{captures.release}.html',
	},
});
