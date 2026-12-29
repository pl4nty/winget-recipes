export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pot-app',
		repo: 'pot-desktop',
	},
	urls: [
		'https://github.com/pot-app/pot-desktop/releases/download/{version}/pot_{version}_x86-setup.exe',
		'https://github.com/pot-app/pot-desktop/releases/download/{version}/pot_{version}_x64-setup.exe',
		'https://github.com/pot-app/pot-desktop/releases/download/{version}/pot_{version}_arm64-setup.exe',
	],
});
