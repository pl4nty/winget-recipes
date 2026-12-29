export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'daruyanagi',
		repo: 'ScreenshotBooth',
	},
	urls: [
		'https://github.com/daruyanagi/ScreenshotBooth/releases/download/v{version}/ScreenshotBooth-v{version}-win-x64.zip',
		'https://github.com/daruyanagi/ScreenshotBooth/releases/download/v{version}/ScreenshotBooth-v{version}-win-arm64.zip',
	],
});
