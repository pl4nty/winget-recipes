export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dl.draftable.com/desktop/releases.win.json',
		regex: /,"Version":"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://dl.draftable.com/desktop/DraftableDesktopSetup-{version}-build.1.exe',
		'https://dl.draftable.com/desktop/DraftableDesktopSystem-{version}.msi',
	],
});
