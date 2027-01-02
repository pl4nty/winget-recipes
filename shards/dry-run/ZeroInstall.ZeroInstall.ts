export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0install',
		repo: '0install-win',
	},
	urls: [
		'https://github.com/0install/0install-win/releases/download/{version}/zero-install.exe',
	],
});
