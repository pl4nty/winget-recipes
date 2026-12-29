export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://sfc-repo.snowflakecomputing.com/snowflake-cli/windows_x86_64/index.html',
		regex: /:\s*none">(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://sfc-repo.snowflakecomputing.com/snowflake-cli/windows_x86_64/{version}/snowflake-cli-{version}.0-x86_64.msi',
	],
});
