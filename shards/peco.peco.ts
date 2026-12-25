export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'peco',
		repo: 'peco',
	},
	urls: [
		'https://github.com/peco/peco/releases/download/v{version}/peco_{version}_windows_amd64.zip',
	],
});
