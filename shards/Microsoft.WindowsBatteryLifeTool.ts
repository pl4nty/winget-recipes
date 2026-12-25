export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'WebBrowsingPowerRelease',
	},
	urls: [
		'https://github.com/microsoft/WebBrowsingPowerRelease/releases/download/v{version}/WindowsBatteryLifeTool-{version}.msi',
	],
});
