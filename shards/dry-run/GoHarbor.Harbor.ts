export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'goharbor',
		repo: 'harbor-cli',
	},
	urls: [
		'https://github.com/goharbor/harbor-cli/releases/download/v{version}/harbor-cli_{version}_windows_amd64.zip',
	],
});
