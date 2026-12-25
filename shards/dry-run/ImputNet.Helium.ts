export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'imputnet',
		repo: 'helium-windows',
	},
	urls: [
		'https://github.com/imputnet/helium-windows/releases/download/{version}/helium_{version}_x64-installer.exe',
		'https://github.com/imputnet/helium-windows/releases/download/{version}/helium_{version}_arm64-installer.exe',
	],
});
