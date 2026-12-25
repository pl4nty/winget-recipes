export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZToolsCenter',
		repo: 'ZTools',
	},
	urls: [
		'https://github.com/ZToolsCenter/ZTools/releases/download/v{version}/ZTools-{version}-win-x64-setup.exe',
	],
});
