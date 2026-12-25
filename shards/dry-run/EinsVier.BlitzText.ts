export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EinsVier',
		repo: 'blitztext-windows',
	},
	urls: [
		'https://github.com/EinsVier/blitztext-windows/releases/download/v{version}/BlitzText-Windows-{version}-win-x64.msi',
	],
});
