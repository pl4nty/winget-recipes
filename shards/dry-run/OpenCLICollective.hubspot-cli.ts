export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-cli-collective',
		repo: 'hubspot-cli',
	},
	urls: [
		'https://github.com/open-cli-collective/hubspot-cli/releases/download/v{version}/hspt_{version}_windows_amd64.zip',
		'https://github.com/open-cli-collective/hubspot-cli/releases/download/v{version}/hspt_{version}_windows_arm64.zip',
	],
});
