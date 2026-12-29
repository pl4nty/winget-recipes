export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://cp.intermedia.net/voice/pbx/TeamsWidgetReleases/Default/Latest-Win/unite-teams-desktop-plugin.exe',
		'https://cp.intermedia.net/voice/pbx/TeamsWidgetReleases/Default/Latest-Win/unite-teams-desktop-plugin-ia32.msi',
		'https://cp.intermedia.net/voice/pbx/TeamsWidgetReleases/Default/Latest-Win/unite-teams-desktop-plugin-x64.msi',
	],
});
