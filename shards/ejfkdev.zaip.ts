export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ejfkdev',
		repo: 'zaip',
	},
	urls: [
		'https://github.com/ejfkdev/zaip/releases/download/v{version}/ejfkdev.zaip-{version}-winget-arm64.zip',
		'https://github.com/ejfkdev/zaip/releases/download/v{version}/ejfkdev.zaip-{version}-winget-x64.zip',
	],
});
