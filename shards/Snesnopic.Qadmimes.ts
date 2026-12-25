export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Snesnopic',
		repo: 'qadmimes',
	},
	urls: [
		'https://github.com/Snesnopic/qadmimes/releases/download/v{version}/qadmimes-windows-x64.zip',
		'https://github.com/Snesnopic/qadmimes/releases/download/v{version}/qadmimes-windows-x86.zip',
		'https://github.com/Snesnopic/qadmimes/releases/download/v{version}/qadmimes-windows-arm64.zip',
	],
});
