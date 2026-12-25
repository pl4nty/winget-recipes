export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LAIJiangFeng',
		repo: 'tauri-dustdesk',
	},
	urls: [
		'https://github.com/LAIJiangFeng/tauri-dustdesk/releases/download/v{version}/DustDesk-{version}-windows-x64-setup.exe',
	],
});
