export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'liquibase',
		repo: 'liquibase',
	},
	urls: [
		'https://github.com/liquibase/liquibase/releases/download/v{version}/liquibase-windows-x64-installer-{version}.exe',
	],
});
