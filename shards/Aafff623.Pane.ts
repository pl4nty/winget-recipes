export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aafff623',
		repo: 'pane',
	},
	urls: [
		'https://github.com/Aafff623/pane/releases/download/v{version}/Pane_{version}_x64-setup.exe',
	],
});
