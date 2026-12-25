export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openai',
		repo: 'openai-cli',
	},
	urls: [
		'https://github.com/openai/openai-cli/releases/download/v{version}/openai_{version}_windows_386.zip',
		'https://github.com/openai/openai-cli/releases/download/v{version}/openai_{version}_windows_amd64.zip',
		'https://github.com/openai/openai-cli/releases/download/v{version}/openai_{version}_windows_arm64.zip',
	],
});
