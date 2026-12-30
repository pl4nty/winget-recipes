export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'keboola',
		repo: 'cli',
	},
	urls: ['https://cli-dist.keboola.com/keboola-cli2/v{version}/keboola-cli2_{version}_windows_amd64.zip'],
});
