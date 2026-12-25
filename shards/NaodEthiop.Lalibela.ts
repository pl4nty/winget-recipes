export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'naodEthiop',
		repo: 'lalibela-cli',
	},
	urls: [
		'https://github.com/naodEthiop/lalibela-cli/releases/download/v{version}/lalibela_{version}_windows_amd64.zip',
	],
});
