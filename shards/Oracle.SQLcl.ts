export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oracle.com/database/sqldeveloper/technologies/sqlcl/download/',
		regex: /sqlcl-(\d+(?:\.\d+){4})\.zip/i,
	},
	urls: [
		{
			url: 'https://download.oracle.com/otn_software/java/sqldeveloper/sqlcl-{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
