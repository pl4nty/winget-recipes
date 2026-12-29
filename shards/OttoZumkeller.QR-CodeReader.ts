export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ottozumkeller',
		repo: 'QR-Code-Reader',
	},
	urls: [
		'https://github.com/ottozumkeller/QR-Code-Reader/releases/download/v{version}/QR-Code-Reader-{version}-x86.msi',
		'https://github.com/ottozumkeller/QR-Code-Reader/releases/download/v{version}/QR-Code-Reader-{version}-x64.msi',
	],
});
