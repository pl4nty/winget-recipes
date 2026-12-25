export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mgajda83',
		repo: 'CertoNiuchacz',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/mgajda83/CertoNiuchacz/releases/download/{github.rawTag}/CertoNiuchacz_{packageVersion}_x64__4tr01tz8fz8e6.msix',
	],
});
