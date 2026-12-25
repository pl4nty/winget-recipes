export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flick9000',
		repo: 'winscript',
	},
	urls: [
		'https://github.com/flick9000/winscript/releases/download/v{version}/winscript-installer.exe',
	],
});
