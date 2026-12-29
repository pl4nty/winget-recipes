export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HS201512',
		repo: '2FormatConverter',
	},
	urls: [
		'https://github.com/HS201512/2FormatConverter/releases/download/{version}/2FC_Setup.exe',
	],
});
