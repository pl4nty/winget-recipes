export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cycl0o0',
		repo: 'OpenDeezer',
	},
	urls: [
		'https://github.com/Cycl0o0/OpenDeezer/releases/download/{github.rawTag}/opendeezer-tui-windows-amd64.exe',
	],
});
