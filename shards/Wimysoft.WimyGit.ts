export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zelon',
		repo: 'wimygit',
	},
	urls: [
		'https://github.com/zelon/wimygit/releases/download/{github.rawTag}/wimygit-windows-{github.rawTag}.zip',
	],
});
