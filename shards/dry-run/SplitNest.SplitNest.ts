export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chafian',
		repo: 'splitnest',
	},
	urls: [
		'https://github.com/chafian/splitnest/releases/download/v{version}/SplitNest-win32-x64-Setup.exe',
	],
});
