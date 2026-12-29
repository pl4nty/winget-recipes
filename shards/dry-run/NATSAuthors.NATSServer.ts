export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nats-io',
		repo: 'nats-server',
	},
	urls: [
		'https://github.com/nats-io/nats-server/releases/download/v{version}/nats-server-v{version}-windows-386.zip',
		'https://github.com/nats-io/nats-server/releases/download/v{version}/nats-server-v{version}-windows-amd64.zip',
		'https://github.com/nats-io/nats-server/releases/download/v{version}/nats-server-v{version}-windows-arm64.zip',
	],
});
