export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tauri-apps',
		repo: 'create-tauri-app',
		method: 'api-sort',
		perPage: 100,
		assetRegex: /-pc-windows-msvc\.exe$/i,
		tagRegex: /^create-tauri-app-v/,
	},
});
