export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nkdAgility',
		repo: 'azure-devops-migration-tools',
	},
	urls: [
		'https://github.com/nkdAgility/azure-devops-migration-tools/releases/download/v{version}/MigrationTools-{version}.zip',
	],
});
