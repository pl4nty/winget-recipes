export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'darthdemono',
		repo: 'PingDD',
	},
	urls: [
		'https://github.com/darthdemono/PingDD/releases/download/v{version}/pingdd-{version}-windows-x86.zip',
		'https://github.com/darthdemono/PingDD/releases/download/v{version}/pingdd-{version}-windows-arm64.zip',
	],
});
