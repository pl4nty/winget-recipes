export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'edde746',
		repo: 'plezy',
	},
	urls: [
		'https://github.com/edde746/plezy/releases/download/{version}/plezy-windows-installer.exe',
	],
});
