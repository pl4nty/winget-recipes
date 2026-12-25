export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'notaryproject',
		repo: 'notation',
	},
	urls: [
		'https://github.com/notaryproject/notation/releases/download/v{version}/notation_{version}_windows_amd64.zip',
	],
});
