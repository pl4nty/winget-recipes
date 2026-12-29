export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gc-updates.elgato.com/windows/sd-update/final/app-version-check.json',
		path: 'Automatic.Version',
	},
	urls: ['https://edge.elgato.com/egc/windows/sd/Stream_Deck_{version}.msi'],
});
