export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'athrvk',
		repo: 'vayu',
	},
	urls: ['https://github.com/athrvk/vayu/releases/download/v{version}/Vayu-x64.exe'],
});
