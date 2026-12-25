export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhugecaomao',
		repo: 'ALTRun',
	},
	urls: ['https://github.com/zhugecaomao/ALTRun/releases/download/{version}/ALTRun_v{version}.zip'],
});
