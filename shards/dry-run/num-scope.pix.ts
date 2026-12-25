export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'num-scope',
		repo: 'pix',
	},
	urls: ['https://github.com/num-scope/pix/releases/download/v{version}/Pix-{version}-win-x64.exe'],
});
