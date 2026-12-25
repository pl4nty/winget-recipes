export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'schemacrawler',
		repo: 'SchemaCrawler-Installers',
	},
	urls: [
		'https://github.com/schemacrawler/SchemaCrawler-Installers/releases/download/v{version}/SchemaCrawler-{version}.msi',
	],
});
