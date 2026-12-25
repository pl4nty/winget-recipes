export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yikuansun',
		repo: 'webkitty',
	},
	urls: [
		'https://github.com/yikuansun/webkitty/releases/download/{github.rawTag}/WebKitty.Setup.{version}.exe',
	],
});
