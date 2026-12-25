export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ehshit',
		repo: 'ehmodpack',
	},
	urls: [
		'https://github.com/ehshit/ehmodpack/releases/download/{github.rawTag}/ehmodpack-windows-x86_64.zip',
	],
});
