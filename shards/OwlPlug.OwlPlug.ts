export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DropSnorz',
		repo: 'OwlPlug',
	},
	urls: [
		'https://github.com/DropSnorz/OwlPlug/releases/download/{version}/OwlPlug-{version}-win-x64.msi',
	],
});
