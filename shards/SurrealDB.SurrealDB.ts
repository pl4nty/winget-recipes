export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'surrealdb',
		repo: 'surrealdb',
	},
	urls: [
		'https://github.com/surrealdb/surrealdb/releases/download/v{version}/surreal-v{version}.windows-amd64.exe',
	],
});
