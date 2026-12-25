export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NineFiveB',
		repo: 'YTile',
	},
	urls: [
		'https://github.com/NineFiveB/YTile/releases/download/{github.rawTag}/ytile-{version}-win-x64.zip',
	],
});
