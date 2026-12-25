export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anyvm-org',
		repo: 'anyvm',
	},
	urls: ['https://github.com/anyvm-org/anyvm/releases/download/v{version}/anyvm-windows-x64.exe'],
});
