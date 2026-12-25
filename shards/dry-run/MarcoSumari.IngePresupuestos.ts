export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ingelibre',
		repo: 'ingepresupuestos',
	},
	urls: [
		'https://github.com/ingelibre/ingepresupuestos/releases/download/v{version}/ingepresupuestos-setup-v{version}.exe',
	],
});
