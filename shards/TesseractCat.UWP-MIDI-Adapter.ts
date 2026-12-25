export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TesseractCat',
		repo: 'UWP-Midi-Adapter',
	},
	urls: [
		'https://github.com/TesseractCat/UWP-Midi-Adapter/releases/download/v{version}/uwp-midi-shim.exe',
	],
});
