export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wixtoolset',
		repo: 'wix',
	},
	urls: ['https://github.com/wixtoolset/wix/releases/download/v{version}/WixAdditionalTools.exe'],
});
