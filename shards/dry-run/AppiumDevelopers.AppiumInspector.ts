export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'appium',
		repo: 'appium-inspector',
	},
	urls: [
		'https://github.com/appium/appium-inspector/releases/download/v{version}/Appium-Inspector-{version}-win-x64.exe',
		'https://github.com/appium/appium-inspector/releases/download/v{version}/Appium-Inspector-{version}-win-arm64.exe',
	],
});
