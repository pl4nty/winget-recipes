export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://storage.googleapis.com/pulsehd/',
		regex: /PulseHD Setup (\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://storage.googleapis.com/pulsehd/PulseHD%20Setup%20{version}.exe',
		'https://storage.googleapis.com/pulsehd/PulseHD%20{version}.msi',
	],
});
