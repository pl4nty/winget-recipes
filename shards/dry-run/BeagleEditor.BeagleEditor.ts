export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'beagleeditor',
		repo: 'editor',
	},
	urls: [
		'https://github.com/beagleeditor/editor/releases/download/v{version}/beagleeditor-windows-BeagleEditor_{version}_x64-setup.exe',
	],
});
