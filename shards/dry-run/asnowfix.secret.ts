export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'asnowfix',
		repo: 'secret',
	},
	urls: [
		'https://github.com/asnowfix/secret/releases/download/v{version}/secret_v{version}_windows_amd64.zip',
	],
});
