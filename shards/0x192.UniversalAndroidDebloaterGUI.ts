export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0x192',
		repo: 'universal-android-debloater',
	},
	urls: [
		'https://github.com/0x192/universal-android-debloater/releases/download/{version}/uad_gui-windows.exe',
	],
});
