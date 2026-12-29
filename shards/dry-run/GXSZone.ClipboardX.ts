export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GXSZone',
		repo: 'ClipboardX',
	},
	urls: [
		'https://github.com/GXSZone/ClipboardX/releases/download/v{version}/clipboardx-windows-x86_64-setup.exe',
	],
});
