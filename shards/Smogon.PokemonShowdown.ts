export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://pokemonshowdown.com/files/PokemonShowdownSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://pokemonshowdown.com/files/PokemonShowdownSetup.exe',
		header: 'etag',
	},
	replace: true,
});
