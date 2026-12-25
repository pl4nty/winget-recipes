export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openaudible',
		repo: 'openaudible',
	},
	urls: [
		'https://github.com/openaudible/openaudible/releases/download/v{version}/OpenAudible_{version}_x86_64.exe',
	],
});
