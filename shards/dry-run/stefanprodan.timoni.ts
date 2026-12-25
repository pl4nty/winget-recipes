export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stefanprodan',
		repo: 'timoni',
	},
	urls: [
		'https://github.com/stefanprodan/timoni/releases/download/v{version}/timoni_{version}_windows_amd64.zip',
	],
});
