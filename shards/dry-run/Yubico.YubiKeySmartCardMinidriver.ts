export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.yubico.com/support/download/smart-card-drivers-tools/',
		regex: /support\/YubiKey-Minidriver-(\d+(?:\.\d+)+)-x86\.msi/i,
	},
	urls: [
		'https://downloads.yubico.com/support/YubiKey-Minidriver-{version}-x86.msi',
		'https://downloads.yubico.com/support/YubiKey-Minidriver-{version}-x64.msi',
	],
});
