export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'diode-editor',
		repo: 'diode',
	},
	urls: [
		'https://github.com/diode-editor/diode/releases/download/{github.rawTag}/diode-windows-x64.exe',
	],
});
