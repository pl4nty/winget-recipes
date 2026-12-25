export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amacneil',
		repo: 'dbmate',
	},
	urls: [
		'https://github.com/amacneil/dbmate/releases/download/{github.rawTag}/dbmate-windows-amd64.exe',
	],
});
