export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LargeModGames',
		repo: 'spotatui',
	},
	urls: [
		'https://github.com/LargeModGames/spotatui/releases/download/v{version}/spotatui-windows-x86_64.zip',
	],
});
