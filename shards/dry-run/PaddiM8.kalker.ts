export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PaddiM8',
		repo: 'kalker',
	},
	urls: ['https://github.com/PaddiM8/kalker/releases/download/v{version}/kalker-windows.msi'],
});
