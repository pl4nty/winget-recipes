export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'display',
	},
	redirectMatch: {
		url: [
			'https://launcher-public-service-prod06.ol.epicgames.com/launcher/api/installer/download/EpicGamesLauncherInstaller.msi',
		],
		regex: /EpicInstaller-(\d+(?:[._-]\d+)*)/i,
	},
});
