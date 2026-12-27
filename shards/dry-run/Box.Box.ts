export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://e3.boxcdn.net/desktop/releases/win/BoxDrive.msi'],
	replace: true,
});
