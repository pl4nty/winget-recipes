export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sophomoresty',
		repo: 'mediago',
	},
	urls: [
		'https://github.com/Sophomoresty/mediago/releases/download/v{version}/mediago_{version}_windows_amd64.zip',
	],
});
