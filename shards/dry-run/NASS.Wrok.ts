export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'manfred-mueller',
		repo: 'Wrok',
	},
	urls: [
		'https://github.com/manfred-mueller/Wrok/releases/download/v{version}/Wrok-Setup-{version}.exe',
	],
});
