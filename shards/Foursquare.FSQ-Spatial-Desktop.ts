export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://spatial-desktop.foursquare.com/releases/win-x64/latest.yml',
	},
});
