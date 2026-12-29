export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://downloads.zohocdn.com/zmail-desktop/windows/latest.yml',
	},
	urls: [
		'https://downloads.zohocdn.com/zmail-desktop/windows/zoho-mail-desktop-lite-installer-x86-v{version}.exe',
		'https://downloads.zohocdn.com/zmail-desktop/windows/zoho-mail-desktop-lite-installer-x64-v{version}.exe',
	],
});
