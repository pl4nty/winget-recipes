export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marquesfelip',
		repo: 'altab',
	},
	urls: [
		'https://github.com/marquesfelip/altab/releases/download/v{version}/altab-setup.exe',
	],
});
