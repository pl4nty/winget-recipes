export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wixtoolset',
		repo: 'wix',
	},
	version: '{version}.0',
	urls: ['https://github.com/wixtoolset/wix/releases/download/{github.rawTag}/wix-cli-x64.msi'],
});
