export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zsuroy',
		repo: 'ctty',
	},
	urls: [
		'https://github.com/zsuroy/ctty/releases/download/v{version}/ctty_Windows_i386.zip',
		'https://github.com/zsuroy/ctty/releases/download/v{version}/ctty_Windows_x86_64.zip',
	],
});
