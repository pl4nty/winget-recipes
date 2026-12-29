export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ingenico.com/apac/resources/ingenico-usb-driver-application-and-installation-guide',
		regex: /(?<build>\d+)-07\/IngenicoUSBDrivers_(?<version>\d+(?:\.\d+)+)_setup_SIGNED\.zip/i,
	},
	urls: [
		{
			url: 'https://ingenico.com/sites/default/files/resource-document/{captures.build}-07/IngenicoUSBDrivers_{version}_setup_SIGNED.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
