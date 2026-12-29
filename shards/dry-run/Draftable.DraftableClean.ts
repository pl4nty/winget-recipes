export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dl.draftable.com/clean/releases.win.json',
		regex: /,"Version":"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://dl.draftable.com/clean/DraftableCleanSetup-{version}-build.1.exe',
		'https://dl.draftable.com/clean/DraftableCleanSystem-{version}.msi',
	],
});
