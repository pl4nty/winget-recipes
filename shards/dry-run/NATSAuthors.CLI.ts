export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nats-io',
		repo: 'natscli',
	},
	urls: [
		'https://github.com/nats-io/natscli/releases/download/v{version}/nats-{version}-windows-386.zip',
		'https://github.com/nats-io/natscli/releases/download/v{version}/nats-{version}-windows-amd64.zip',
		'https://github.com/nats-io/natscli/releases/download/v{version}/nats-{version}-windows-arm64.zip',
	],
});
