export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'neokapi',
		repo: 'neokapi',
	},
	urls: [
		'https://github.com/neokapi/neokapi/releases/download/v{version}/kapi-cli_{version}_windows_amd64.zip',
		'https://github.com/neokapi/neokapi/releases/download/v{version}/kapi-cli_{version}_windows_arm64.zip',
	],
});
