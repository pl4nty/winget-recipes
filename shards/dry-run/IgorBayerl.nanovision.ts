export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IgorBayerl',
		repo: 'nanovision',
	},
	urls: [
		'https://github.com/IgorBayerl/nanovision/releases/download/v{version}/nanovision_{version}_windows_amd64.zip',
	],
});
