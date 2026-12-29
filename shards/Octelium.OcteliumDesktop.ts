export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'octelium',
		repo: 'octelium-desktop',
	},
	urls: [
		'https://github.com/octelium/octelium-desktop/releases/download/v{version}/octelium-desktop-windows-amd64-Octelium.Desktop_{version}_x64_en-US.msi',
		'https://github.com/octelium/octelium-desktop/releases/download/v{version}/octelium-desktop-windows-arm64-Octelium.Desktop_{version}_arm64_en-US.msi',
	],
});
