export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rouchant',
		repo: 'Zenit-Tauri',
	},
	urls: [
		'https://github.com/Rouchant/Zenit-Tauri/releases/download/v{version}/Zenit_{version}_x64-setup.exe',
	],
});
