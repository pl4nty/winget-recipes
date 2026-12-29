export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://desktop.miro.com/platforms/win32-x86-nsis-pu/latest.yml',
		path: 'version',
	},
	urls: [
		'https://desktop.miro.com/platforms/win32-x86-nsis-pu/Miro-setup.exe',
		'https://desktop.miro.com/platforms/win32-nsis-pu/Miro-setup.exe',
	],
});
