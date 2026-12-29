export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.snowflake.com/en/release-notes/clients-drivers/odbc-2026.html',
		regex: /-oct-\d+-\d+">Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://sfc-repo.snowflakecomputing.com/odbc/win32/{version}/snowflake32_odbc-{version}.msi',
		'https://sfc-repo.snowflakecomputing.com/odbc/win64/{version}/snowflake64_odbc-{version}.msi',
	],
});
