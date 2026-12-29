export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Stevekk11',
		repo: 'CDBurner10',
	},
	urls: [
		'https://github.com/Stevekk11/CDBurner10/releases/download/v{version}/CDBurner10-{version}-win-x64.msi',
	],
});
