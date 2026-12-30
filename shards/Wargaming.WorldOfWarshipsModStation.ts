export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wows-modstation-cfg.wgcdn.co/wows/modstation_configuration.xml',
		regex: /(\d+(?:\.\d+)+)_wows\/WG\.ModStation\.WOWS\.Setup\.exe/i,
	},
	urls: [
		'https://dl-wows-gc.wargaming.net/projects/mods/ModStation/release/{version}_wows/WG.ModStation.WOWS.Setup.exe',
	],
});
