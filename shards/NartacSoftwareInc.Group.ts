function iisCrypto(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'file',
		},
		urls: [`https://download.nartacsoftware.com/IISCrypto/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://download.nartacsoftware.com/IISCrypto/${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'NartacSoftwareInc.IISCryptoCLI': iisCrypto('IISCryptoCli'),
	'NartacSoftwareInc.IISCryptoGUI': iisCrypto('IISCrypto'),
};
