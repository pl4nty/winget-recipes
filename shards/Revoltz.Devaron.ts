export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devaron.app/',
		regex: /DevaronInstaller\.exe\?v=(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: ['https://devaron.app/DevaronInstaller.exe?v={version}'],
});
