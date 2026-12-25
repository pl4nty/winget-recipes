export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'micronaut-projects',
		repo: 'micronaut-starter',
	},
	urls: [
		'https://github.com/micronaut-projects/micronaut-starter/releases/download/v{version}/mn-win-amd64-v{version}.zip',
	],
});
