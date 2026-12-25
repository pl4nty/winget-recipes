export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://cdn-launcher.ascension-patch.com/update/latest.yml',
	},
});
