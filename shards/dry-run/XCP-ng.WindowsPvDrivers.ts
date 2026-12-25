export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xcp-ng',
		repo: 'win-pv-drivers',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/xcp-ng/win-pv-drivers/releases/download/{github.rawTag}/xcpng-winpv-{version}.0-Release-x64.zip',
	],
});
