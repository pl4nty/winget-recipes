export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://builds.desktopapp.smartsheet.com/public/win32/latest.yml',
	},
});
