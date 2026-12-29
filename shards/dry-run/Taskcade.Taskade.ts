export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://apps.taskade.com/updates/latest.yml',
	},
	urls: [
		'https://apps.taskade.com/updates/Taskade_Setup_{version}_x64.exe',
		'https://apps.taskade.com/updates/Taskade_Setup_{version}_arm64.exe',
	],
});
