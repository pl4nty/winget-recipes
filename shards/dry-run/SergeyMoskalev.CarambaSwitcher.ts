export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://cdn.caramba-switcher.com/files/win/CarambaSwitcherClassicSetup-latest.exe'],
});
