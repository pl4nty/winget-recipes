export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gary-zy',
		repo: 'AliasGUI',
	},
	urls: [
		'https://github.com/Gary-zy/AliasGUI/releases/download/v{version}/AliasGUI.Setup.{version}.exe',
	],
});
