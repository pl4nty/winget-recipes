export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'z4yx',
		repo: 'GoAuthing',
	},
	urls: ['https://github.com/z4yx/GoAuthing/releases/download/v{version}/auth-thu.win64.exe'],
});
