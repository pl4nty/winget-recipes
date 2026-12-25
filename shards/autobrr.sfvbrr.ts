export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'autobrr',
		repo: 'sfvbrr',
	},
	urls: [
		'https://github.com/autobrr/sfvbrr/releases/download/{github.rawTag}/sfvbrr_{version}_windows_x86_64.zip',
	],
});
