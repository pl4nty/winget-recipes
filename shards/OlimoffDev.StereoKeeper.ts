export default defineShard({
	strategy: 'github-release',
	version: '{version}.0.0',
	github: {
		owner: 'Avazbek22',
		repo: 'StereoKeeper',
	},
	urls: [
		'https://github.com/Avazbek22/StereoKeeper/releases/download/v{version}/StereoKeeper-v{version}-win-x64.exe',
		'https://github.com/Avazbek22/StereoKeeper/releases/download/v{version}/StereoKeeper-v{version}-win-arm64.exe',
	],
});
