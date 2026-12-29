export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://lt-sampling.kuracloud.com/lt-sampling.appinstaller',
		path: 'AppInstaller.0.MainPackage.0._attributes.Version',
	},
	urls: [
		'{data.AppInstaller.0.MainPackage.0._attributes.Uri|.msix|.msi}',
		'AppInstaller.0.MainPackage.0._attributes.Uri',
	],
});
