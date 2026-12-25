export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'transmission-remote-gui',
		repo: 'transgui',
	},
	urls: [
		'https://github.com/transmission-remote-gui/transgui/releases/download/v{version}/transgui-{version}-setup.exe',
		'https://github.com/transmission-remote-gui/transgui/releases/download/v{version}/transgui-{version}-setup_64bit.exe',
	],
});
