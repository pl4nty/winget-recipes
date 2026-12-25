export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YaSuenag',
		repo: 'SimpleCom',
	},
	urls: [
		'https://github.com/YaSuenag/SimpleCom/releases/download/v{version}/SimpleComInstaller-{version}.msi',
	],
});
