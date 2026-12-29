export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://quadrillion.io/latest-windows.yml',
	},
	urls: ['https://quadrillion.ai/download/qualia-{version}-windows-x64-user-setup.exe'],
});
