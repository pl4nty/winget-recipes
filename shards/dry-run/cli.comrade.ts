export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'firatkutay',
		repo: 'cli-comrade',
	},
	urls: [
		'https://github.com/firatkutay/cli-comrade/releases/download/v{version}/comrade_{version}_windows_amd64.zip',
	],
});
