export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.eclipse.org/theia/ide/latest/windows/latest.yml',
	},
});
