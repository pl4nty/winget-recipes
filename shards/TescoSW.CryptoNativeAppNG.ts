export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.tescosw.cz/crypto/files/cryptong_updates.json',
		path: '0.Version',
	},
	urls: [
		'https://download.tescosw.cz/crypto/files/cryptong/Installer-Crypto-Native-App-NG-v{version}-x86-MUI.msi',
		'https://download.tescosw.cz/crypto/files/cryptong/Installer-Crypto-Native-App-NG-v{version}-x64-MUI.msi',
	],
});
