export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://learn.microsoft.com/en-us/windows-hardware/drivers/bluetooth/testing-btp-setup-package',
		regex:
			/download\.microsoft\.com\/download\/(?<path>[0-9a-f/-]+)\/BluetoothTestPlatformPack-(?<version>\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://download.microsoft.com/download/{captures.path}/BluetoothTestPlatformPack-{version}.msi',
	],
});
