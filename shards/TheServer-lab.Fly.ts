export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheServer-lab',
		repo: 'fly',
	},
	urls: [
		'https://github.com/TheServer-lab/fly/releases/download/v{version}/fly-installer-{version}.exe',
	],
});
