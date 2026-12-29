export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyberbara01',
		repo: 'aitudesk',
	},
	urls: [
		'https://github.com/cyberbara01/aitudesk/releases/download/v{version}/AITU-Desk_{version}_x64-setup.exe',
	],
});
