export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://package.cdn.ivysci.com/ivysci-release-updater/latest.yml',
	},
});
