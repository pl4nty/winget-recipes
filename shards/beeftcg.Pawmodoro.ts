export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'beeftcg-eng',
		repo: 'pawmodoro',
	},
	urls: [
		'https://github.com/beeftcg-eng/pawmodoro/releases/download/v{version}/Pawmodoro-Setup.exe',
	],
});
