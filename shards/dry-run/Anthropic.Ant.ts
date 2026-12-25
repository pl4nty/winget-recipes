export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anthropics',
		repo: 'anthropic-cli',
	},
	urls: [
		'https://github.com/anthropics/anthropic-cli/releases/download/v{version}/ant_{version}_windows_386.zip',
		'https://github.com/anthropics/anthropic-cli/releases/download/v{version}/ant_{version}_windows_amd64.zip',
		'https://github.com/anthropics/anthropic-cli/releases/download/v{version}/ant_{version}_windows_arm64.zip',
	],
});
