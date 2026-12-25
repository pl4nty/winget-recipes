export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dbt-labs',
		repo: 'dbt',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/dbt-labs/dbt/releases/download/{github.rawTag}/dbt-core-{version}-x86_64-pc-windows-msvc.zip',
	],
});
