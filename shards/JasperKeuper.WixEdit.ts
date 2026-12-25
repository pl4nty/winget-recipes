export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WixEdit',
		repo: 'WixEdit',
	},
	urls: ['https://github.com/WixEdit/WixEdit/releases/download/v{version}/WixEdit-{version}.msi'],
});
