export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lbailey94',
		repo: 'whitemagic',
	},
	urls: [
		'https://github.com/lbailey94/whitemagic/releases/download/v{version}/wm-windows-x86_64.exe',
	],
});
