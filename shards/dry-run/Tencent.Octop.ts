export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TencentCloud',
		repo: 'Octop',
	},
	urls: [
		'https://github.com/TencentCloud/Octop/releases/download/v{version}/Octop-desktop-windows-amd64-{version}.exe',
		'https://github.com/TencentCloud/Octop/releases/download/v{version}/Octop-desktop-windows-arm64-{version}.exe',
	],
});
