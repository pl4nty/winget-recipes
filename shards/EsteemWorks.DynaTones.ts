export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'esteemworks',
		repo: 'DynaTones',
	},
	urls: [
		'https://github.com/esteemworks/DynaTones/releases/download/v{version}/DynaTones-Setup-{version}.exe',
	],
});
