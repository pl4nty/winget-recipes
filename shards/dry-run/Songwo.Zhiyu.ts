export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Songwo',
		repo: 'zhiyu',
	},
	urls: ['https://github.com/Songwo/zhiyu/releases/download/v{version}/Zhiyu-{version}-setup.exe'],
});
