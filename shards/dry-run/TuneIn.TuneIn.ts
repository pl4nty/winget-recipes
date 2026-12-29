export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://cdn-desktop.tunein.com/release/latest.yml',
	},
});
