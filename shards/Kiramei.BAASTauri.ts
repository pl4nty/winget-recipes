export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kiramei',
		repo: 'baas-tauri',
	},
	urls: [
		'https://github.com/Kiramei/baas-tauri/releases/download/{version}/BAAS.Tauri_{version}_x64-setup.exe',
		'https://github.com/Kiramei/baas-tauri/releases/download/{version}/BAAS.Tauri_{version}_arm64-setup.exe',
	],
});
