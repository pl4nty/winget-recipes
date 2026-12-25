export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OhRudi',
		repo: 'Sims-3-Package-Reducer-S3PR-by-OhRudi',
	},
	urls: [
		'https://github.com/OhRudi/Sims-3-Package-Reducer-S3PR-by-OhRudi/releases/download/v{version}/S3PR.exe',
	],
});
