export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'herdrdev',
		repo: 'herdr',
	},
	urls: ['https://github.com/herdrdev/herdr/releases/download/v{version}/herdr-windows-x86_64.zip'],
});
