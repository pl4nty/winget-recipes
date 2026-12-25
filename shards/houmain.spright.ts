export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'houmain',
		repo: 'spright',
	},
	urls: [
		'https://github.com/houmain/spright/releases/download/{github.rawTag}/spright-{version}-win64.zip',
	],
});
