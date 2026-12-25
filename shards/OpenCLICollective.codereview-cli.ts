export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-cli-collective',
		repo: 'codereview-cli',
	},
	urls: [
		'https://github.com/open-cli-collective/codereview-cli/releases/download/v{version}/cr_v{version}_windows_amd64.zip',
		'https://github.com/open-cli-collective/codereview-cli/releases/download/v{version}/cr_v{version}_windows_arm64.zip',
	],
});
