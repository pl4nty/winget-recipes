export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.snowflake.com/content/snowflake-site/global/en/developers/downloads/snowsql.model.json',
		regex: /snowsql-(\d+\.\d+\.\d+)-windows_x86_64\.msi/i,
	},
	urls: [
		'https://sfc-repo.snowflakecomputing.com/snowsql/bootstrap/1.5/windows_x86_64/snowsql-{version}-windows_x86_64.msi',
	],
});
