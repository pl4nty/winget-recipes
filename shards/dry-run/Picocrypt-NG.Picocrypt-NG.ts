export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Picocrypt-NG',
		repo: 'Picocrypt-NG',
	},
	urls: [
		'https://github.com/Picocrypt-NG/Picocrypt-NG/releases/download/{version}/Picocrypt-NG-Setup.exe',
	],
});
