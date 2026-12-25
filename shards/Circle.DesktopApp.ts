export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://desktop.circle.so/latest.yml',
	},
	urls: ['https://desktop.circle.so/Circle-{version}.exe'],
});
