export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qingshihuan',
		repo: 'pingyi',
	},
	urls: [
		'https://github.com/qingshihuan/pingyi/releases/download/v{version}/PingYi-Complete-{version}-win-x64-setup.exe',
	],
});
