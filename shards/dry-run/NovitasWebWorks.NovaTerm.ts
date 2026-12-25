export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'novitaswebworks',
		repo: 'novaterm',
	},
	urls: [
		'https://github.com/novitaswebworks/novaterm/releases/download/v{version}/NovaTerm_{version}_x64_en-US.msi',
	],
});
