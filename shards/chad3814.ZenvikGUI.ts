export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chad3814',
		repo: 'zenvik',
	},
	urls: [
		'https://github.com/chad3814/zenvik/releases/download/v{version}/zenvik-gui_{version}_windows_amd64.zip',
	],
});
