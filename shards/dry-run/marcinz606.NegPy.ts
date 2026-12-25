export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marcinz606',
		repo: 'NegPy',
	},
	urls: [
		'https://github.com/marcinz606/NegPy/releases/download/{version}/NegPy-{version}-Win64-Setup.exe',
	],
});
