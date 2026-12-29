export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SosomLab',
		repo: 'nexa-sql',
	},
	urls: [
		'https://github.com/SosomLab/nexa-sql/releases/download/v{version}/nexa-sql-{version}-windows-x64.msi',
	],
});
