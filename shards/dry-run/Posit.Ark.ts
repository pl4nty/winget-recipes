export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'posit-dev',
		repo: 'ark',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/posit-dev/ark/releases/download/{version}/ark-{version}-windows-x64.zip',
	],
});
