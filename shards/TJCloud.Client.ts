export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PlotnikovDL',
		repo: 'tjcloud-client',
	},
	urls: [
		'https://github.com/PlotnikovDL/tjcloud-client/releases/download/v{version}/TJCloudClient-{version}-win-x64-setup.exe',
	],
});
