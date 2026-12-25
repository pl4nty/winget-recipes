export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SecretLUL',
		repo: 'WinMedic',
	},
	urls: [
		'https://github.com/SecretLUL/WinMedic/releases/download/v{version}/winmedic-v{version}.exe',
	],
});
