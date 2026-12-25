export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M-Abozaid',
		repo: 'airusb-releases',
	},
	urls: [
		'https://github.com/M-Abozaid/airusb-releases/releases/download/{github.rawTag}/UsbAirSetup-{version}.exe',
	],
});
