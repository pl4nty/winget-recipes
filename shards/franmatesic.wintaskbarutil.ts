export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'franmatesic',
		repo: 'win-taskbar-util',
	},
	urls: [
		'https://github.com/franmatesic/win-taskbar-util/releases/download/{github.rawTag}/wintaskbarutil-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
