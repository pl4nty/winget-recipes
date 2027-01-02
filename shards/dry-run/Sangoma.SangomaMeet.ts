export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://meet.sangoma.com/apps/desktop/latest/windows/latest.yml',
	},
	urls: [
		'https://meet.sangoma.com/apps/desktop/{version}-770/windows/sangoma-meet-ia32.exe',
		'https://meet.sangoma.com/apps/desktop/{version}-770/windows/sangoma-meet-x64.exe',
	],
});
