export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BioKalandra',
		repo: 'oreja',
	},
	urls: [
		'https://github.com/BioKalandra/oreja/releases/download/v{version}/Oreja.exe',
	],
});
