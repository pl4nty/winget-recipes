export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StruisICT',
		repo: 'ClutterCutter',
	},
	urls: [
		'https://github.com/StruisICT/ClutterCutter/releases/download/v{version}/ClutterCutter.msi',
	],
});
