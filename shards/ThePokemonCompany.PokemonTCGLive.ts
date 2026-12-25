export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://installer.studio-prod.pokemon.com/installer/PokemonTCGLiveInstaller.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://installer.studio-prod.pokemon.com/installer/PokemonTCGLiveInstaller.msi',
		header: 'etag',
	},
	replace: true,
});
