export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thaddeusm',
		repo: 'seatsmart-FHSU',
	},
	urls: [
		{
			url: 'https://github.com/thaddeusm/seatsmart-FHSU/releases/download/v{version}/Seatsmart-Setup-{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
