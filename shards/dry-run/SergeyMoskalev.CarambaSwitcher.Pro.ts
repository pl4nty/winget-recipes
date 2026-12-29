export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://cdn.caramba-switcher.com/files/win/CarambaSwitcherProSetup-latest.exe'],
});
