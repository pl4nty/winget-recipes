export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tromoSM',
		repo: 'xcreenDesk',
	},
	urls: [
		'https://github.com/tromoSM/xcreenDesk/releases/download/v{version}/XcreenDesk-windows-installer.exe',
	],
});
