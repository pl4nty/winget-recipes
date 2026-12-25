export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Youda008',
		repo: 'DoomRunner',
	},
	urls: [
		'https://github.com/Youda008/DoomRunner/releases/download/v{version}/DoomRunner-{version}-Windows-legacy_i386-static_exe.zip',
		'https://github.com/Youda008/DoomRunner/releases/download/v{version}/DoomRunner-{version}-Windows-recent_x86_64-static_exe.zip',
	],
});
