export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'APPLEVODKARUS',
		repo: 'ShiftPad',
	},
	urls: [
		'https://github.com/APPLEVODKARUS/ShiftPad/releases/download/v{version}/ShiftPad-Setup-{version}.exe',
	],
});
