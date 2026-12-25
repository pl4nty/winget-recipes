export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zed-industries',
		repo: 'zed',
	},
	urls: [
		'https://github.com/zed-industries/zed/releases/download/v{version}/Zed-x86_64.exe',
		'https://github.com/zed-industries/zed/releases/download/v{version}/Zed-aarch64.exe',
	],
});
