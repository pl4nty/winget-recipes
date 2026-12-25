export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0GMou',
		repo: 'mpv2winget',
	},
	urls: ['https://github.com/0GMou/mpv2winget/releases/download/v{version}/mpv_installer_x64.exe'],
});
