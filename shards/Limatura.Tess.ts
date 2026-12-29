export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Limatura',
		repo: 'tessera',
	},
	urls: [
		'https://github.com/Limatura/tessera/releases/download/v{version}/tess-windows-x86_64.zip',
	],
});
