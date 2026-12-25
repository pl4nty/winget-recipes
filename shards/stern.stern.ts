export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stern',
		repo: 'stern',
	},
	urls: [
		'https://github.com/stern/stern/releases/download/v{version}/stern_{version}_windows_amd64.zip',
		'https://github.com/stern/stern/releases/download/v{version}/stern_{version}_windows_arm64.zip',
	],
});
