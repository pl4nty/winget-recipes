export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codedev-david',
		repo: 'termpolis',
	},
	urls: [
		'https://github.com/codedev-david/termpolis/releases/download/v{version}/Termpolis.Setup.{version}.exe',
	],
});
