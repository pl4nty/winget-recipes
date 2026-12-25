export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MrZoidberg',
		repo: 'bookmux',
	},
	urls: [
		'https://github.com/MrZoidberg/bookmux/releases/download/v{version}/bookmux_{version}_Windows_arm64.zip',
		'https://github.com/MrZoidberg/bookmux/releases/download/v{version}/bookmux_{version}_Windows_x86_64.zip',
	],
});
