export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tareqimbasher',
		repo: 'NetPad',
	},
	urls: [
		'https://github.com/tareqimbasher/NetPad/releases/download/v{version}/netpad-{version}-win-x64.exe',
	],
});
