export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nasiridrishi',
		repo: 'yank',
	},
	urls: ['https://github.com/nasiridrishi/yank/releases/download/v{version}/yank-windows.exe'],
});
