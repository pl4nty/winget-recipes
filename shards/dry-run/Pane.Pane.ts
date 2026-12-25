export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ItsJazii',
		repo: 'pane',
	},
	urls: [
		'https://github.com/ItsJazii/pane/releases/download/v{version}/Pane_{version}_x64-setup.exe',
	],
});
