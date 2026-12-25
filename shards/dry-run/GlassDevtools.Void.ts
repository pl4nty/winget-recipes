export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'voideditor',
		repo: 'binaries',
	},
	urls: [
		'https://github.com/voideditor/binaries/releases/download/{version}/VoidUserSetup-x64-{version}.exe',
		'https://github.com/voideditor/binaries/releases/download/{version}/VoidUserSetup-arm64-{version}.exe',
		'https://github.com/voideditor/binaries/releases/download/{version}/VoidSetup-x64-{version}.exe',
		'https://github.com/voideditor/binaries/releases/download/{version}/VoidSetup-arm64-{version}.exe',
		'https://github.com/voideditor/binaries/releases/download/{version}/Void-x64-{version}.msi',
	],
});
