export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NickeManarin',
		repo: 'ScreenToGif',
	},
	urls: [
		'https://github.com/NickeManarin/ScreenToGif/releases/download/{version}/ScreenToGif.{version}.Setup.x86.msi',
		'https://github.com/NickeManarin/ScreenToGif/releases/download/{version}/ScreenToGif.{version}.Setup.x64.msi',
		'https://github.com/NickeManarin/ScreenToGif/releases/download/{version}/ScreenToGif.{version}.Setup.Arm64.msi',
		'https://github.com/NickeManarin/ScreenToGif/releases/download/{version}/ScreenToGif.{version}.Package.x86.msix',
		'https://github.com/NickeManarin/ScreenToGif/releases/download/{version}/ScreenToGif.{version}.Package.x64.msix',
		'https://github.com/NickeManarin/ScreenToGif/releases/download/{version}/ScreenToGif.{version}.Package.arm64.msix',
	],
});
