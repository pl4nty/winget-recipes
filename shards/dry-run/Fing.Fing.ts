export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://get.fing.com/fing-desktop-releases/win/latest.yml',
	},
});
