export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.cloud.lastpass.com/windows_installer/LastPassInstaller.msi'],
});
