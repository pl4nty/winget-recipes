export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhangzejing',
		repo: 'ThinkReader',
	},
	urls: [
		'https://github.com/zhangzejing/ThinkReader/releases/download/v{version}/ThinkReader-Setup-{version}-win_x64.exe',
	],
});
