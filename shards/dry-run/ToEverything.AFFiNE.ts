export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'toeverything',
		repo: 'AFFiNE',
	},
	urls: [
		'https://github.com/toeverything/AFFiNE/releases/download/v{version}/affine-{version}-stable-windows-x64.exe',
		'https://github.com/toeverything/AFFiNE/releases/download/v{version}/affine-{version}-stable-windows-arm64.exe',
		'https://github.com/toeverything/AFFiNE/releases/download/v{version}/affine-{version}-stable-windows-x64.nsis.exe',
		'https://github.com/toeverything/AFFiNE/releases/download/v{version}/affine-{version}-stable-windows-arm64.nsis.exe',
	],
});
