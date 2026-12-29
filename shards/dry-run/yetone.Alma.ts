export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://updates.alma.now/latest.yml',
	},
	urls: ['https://updates.alma.now/alma-{version}-win-x64.exe'],
});
