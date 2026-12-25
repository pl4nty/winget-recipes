export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mealman1551',
		repo: 'ArchivedDataCodec',
	},
	urls: [
		'https://github.com/Mealman1551/ArchivedDataCodec/releases/download/v{version}/adc{version}_amd64setup.exe',
	],
});
