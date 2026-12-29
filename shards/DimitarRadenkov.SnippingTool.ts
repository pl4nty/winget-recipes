export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dimitar-radenkov',
		repo: 'Pointframe',
	},
	urls: [
		'https://github.com/dimitar-radenkov/Pointframe/releases/download/v{version}/SnippingTool-{version}-Setup.exe',
	],
});
