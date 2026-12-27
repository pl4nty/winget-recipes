export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TurboVNC',
		repo: 'turbovnc',
	},
	urls: [
		'https://github.com/TurboVNC/turbovnc/releases/download/{version}/TurboVNC-{version}-x64.exe',
	],
});
