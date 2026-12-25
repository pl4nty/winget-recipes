export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'muandane',
		repo: 'goji',
	},
	urls: [
		'https://github.com/muandane/goji/releases/download/v{version}/goji_v{version}_Windows_x86_64.zip',
	],
});
