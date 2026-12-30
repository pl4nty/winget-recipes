export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nkdAgility',
		repo: 'azure-devops-migration-tools',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v?(?=\d+\.\d+\.\d+-Preview\.\d+$)/,
	},
	urls: [
		{
			url: 'https://github.com/nkdAgility/azure-devops-migration-tools/releases/download/{github.rawTag}/MigrationTools-{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
