export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://toggl.com/track/toggl-desktop/downloads/windows/stable/TogglTrack-windows64.exe'],
});
