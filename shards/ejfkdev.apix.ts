export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ejfkdev',
		repo: 'apix',
	},
	urls: [
		'https://github.com/ejfkdev/apix/releases/download/v{version}/apix-windows-amd64.exe',
	],
});
