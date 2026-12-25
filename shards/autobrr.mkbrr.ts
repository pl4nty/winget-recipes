export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'autobrr',
		repo: 'mkbrr',
	},
	urls: [
		'https://github.com/autobrr/mkbrr/releases/download/{github.rawTag}/mkbrr_{version}_windows_x86_64.zip',
	],
});
