export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'isubroto',
		repo: 'temp_cleaner',
	},
	urls: [
		'https://github.com/isubroto/temp_cleaner/releases/download/v{version}/DeepCleaner-{version}.msi',
	],
});
