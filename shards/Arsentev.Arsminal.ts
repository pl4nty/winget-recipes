export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arsentev-ai',
		repo: 'arsminal',
	},
	urls: [
		'https://github.com/arsentev-ai/arsminal/releases/download/v{version}/Arsminal-Setup-{version}.exe',
	],
});
