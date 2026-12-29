export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://releases.app.herohealth.net/production/win32/x64/HeroSidekickSetup.exe',
		'https://releases.app.herohealth.net/production/win32/x64/HeroSidekickSetup.msi',
	],
});
