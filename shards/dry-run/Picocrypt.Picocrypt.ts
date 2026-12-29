export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Picocrypt',
		repo: 'Picocrypt',
	},
	urls: ['https://github.com/Picocrypt/Picocrypt/releases/download/{version}/Picocrypt.exe'],
});
