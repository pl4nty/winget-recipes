export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mortenn',
		repo: 'BrowserPicker',
	},
	urls: ['https://github.com/mortenn/BrowserPicker/releases/download/v{version}/BrowserPicker.msi'],
});
