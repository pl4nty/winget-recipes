export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'upx',
		repo: 'upx',
	},
	urls: [
		'https://github.com/upx/upx/releases/download/v{version}/upx-{version}-win32.zip',
		'https://github.com/upx/upx/releases/download/v{version}/upx-{version}-win64.zip',
	],
});
