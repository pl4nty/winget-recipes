export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'dwccheck',
	},
	urls: [
		'https://github.com/RakTikoo/dwccheck/releases/download/v{version}/dwccheck.exe',
	],
});
