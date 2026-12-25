export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XVSHIFU',
		repo: 'myEnv',
	},
	urls: ['https://github.com/XVSHIFU/myEnv/releases/download/v{version}/myenv-windows-amd64.exe'],
});
