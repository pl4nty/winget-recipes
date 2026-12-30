export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-cli-collective',
		repo: 'salesforce-cli',
	},
	urls: [
		'https://github.com/open-cli-collective/salesforce-cli/releases/download/v{version}/sfdc_{version}_windows_amd64.zip',
		'https://github.com/open-cli-collective/salesforce-cli/releases/download/v{version}/sfdc_{version}_windows_arm64.zip',
	],
});
