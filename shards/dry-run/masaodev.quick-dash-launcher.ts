export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'masaodev',
		repo: 'quick-dash-launcher',
	},
	urls: [
		'https://github.com/masaodev/quick-dash-launcher/releases/download/v{version}/QuickDashLauncher.Setup.{version}.exe',
	],
});
