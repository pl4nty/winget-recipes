export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nats-io',
		repo: 'nsc',
	},
	urls: ['https://github.com/nats-io/nsc/releases/download/v{version}/nsc-windows-amd64.zip'],
});
