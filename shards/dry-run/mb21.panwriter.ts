export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mb21',
		repo: 'panwriter',
	},
	urls: [
		'https://github.com/mb21/panwriter/releases/download/v{version}/PanWriter-Setup-{version}.exe',
	],
});
