export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xpipe-io',
		repo: 'xpipe',
	},
	urls: [
		'https://github.com/xpipe-io/xpipe/releases/download/{version}/xpipe-portable-windows-x86_64.zip',
	],
});
