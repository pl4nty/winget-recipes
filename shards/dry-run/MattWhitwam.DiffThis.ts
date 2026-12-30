export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'matt-dx',
		repo: 'diffthis',
	},
	urls: [
		'https://github.com/matt-dx/diffthis/releases/download/v{version}/DiffThis-windows-x64.zip',
	],
});
