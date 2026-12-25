export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CorporateClash',
		repo: 'pyside2-releases',
	},
	urls: [
		'https://github.com/CorporateClash/pyside2-releases/releases/download/v{version}/installer.exe',
	],
});
