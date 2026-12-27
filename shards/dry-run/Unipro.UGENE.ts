export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ugeneunipro',
		repo: 'ugene',
	},
	urls: [
		'https://github.com/ugeneunipro/ugene/releases/download/{version}/ugene-{version}-win-x86-64.exe',
	],
});
