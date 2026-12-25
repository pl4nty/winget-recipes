export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fedi-Must',
		repo: 'EyesAndEars',
	},
	urls: [
		'https://github.com/Fedi-Must/EyesAndEars/releases/download/{github.rawTag}/EyesAndEars-{version}-x64.exe',
	],
});
