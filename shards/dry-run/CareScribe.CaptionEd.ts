export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://storage.googleapis.com/captioned-desktop-releases/latest.yml',
	},
});
