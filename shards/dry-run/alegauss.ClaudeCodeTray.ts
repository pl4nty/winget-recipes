export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alegauss',
		repo: 'claude-tray',
	},
	urls: [
		'https://github.com/alegauss/claude-tray/releases/download/v{version}/ClaudeTray-Setup.exe',
	],
});
