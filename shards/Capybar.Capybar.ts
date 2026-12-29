export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ruskyvisky',
		repo: 'minidock-releases',
	},
	urls: [
		'https://github.com/ruskyvisky/minidock-releases/releases/download/v{version}/Capybar-Setup-{version}.exe',
	],
});
