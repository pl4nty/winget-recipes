export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'confluentinc',
		repo: 'cli',
	},
	urls: [
		'https://github.com/confluentinc/cli/releases/download/v{version}/confluent_{version}_windows_amd64.zip',
		'https://github.com/confluentinc/cli/releases/download/v{version}/confluent_{version}_windows_amd64.exe',
	],
});
