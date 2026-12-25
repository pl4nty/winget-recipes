export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'awslabs',
		repo: 'llrt',
	},
	urls: ['https://github.com/awslabs/llrt/releases/download/{github.rawTag}/llrt-windows-x64.zip'],
});
