export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wildfoundry',
		repo: 'dataplicity-cli',
	},
	urls: [
		'https://github.com/wildfoundry/dataplicity-cli/releases/download/v{version}/dataplicity-cli-{version}-windows-x64.msi',
	],
});
