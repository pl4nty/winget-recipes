export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://qemu.weilnetz.de/w64/',
		regex:
			/(?<year>\d{4})-(?<month>\d\d)-(?<day>\d\d)<\/strong>: New QEMU installers? \((?<version>\d+(?:\.\d+)+)\)/i,
	},
	urls: [
		'https://qemu.weilnetz.de/w64/{captures.year}/qemu-w64-setup-{captures.year}{captures.month}{captures.day}.exe',
		{
			url: 'https://qemu.weilnetz.de/aarch64/{captures.year}/qemu-arm-setup-{captures.year}{captures.month}{captures.day}.exe',
			overrides: { Architecture: 'arm64' },
		},
	],
});
