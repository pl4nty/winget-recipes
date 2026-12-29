export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spizganed',
		repo: 'QuickBuds',
	},
	urls: [
		'https://github.com/spizganed/QuickBuds/releases/download/v{version}/QuickBuds{version}-windows-x64-setup.exe',
	],
});
