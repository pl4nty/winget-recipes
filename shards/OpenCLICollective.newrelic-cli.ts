export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-cli-collective',
		repo: 'newrelic-cli',
	},
	urls: [
		'https://github.com/open-cli-collective/newrelic-cli/releases/download/v{version}/nrq_v{version}_windows_amd64.zip',
		'https://github.com/open-cli-collective/newrelic-cli/releases/download/v{version}/nrq_v{version}_windows_arm64.zip',
	],
});
