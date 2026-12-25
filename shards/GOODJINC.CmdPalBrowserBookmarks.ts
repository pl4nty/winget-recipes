export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GOODJINC',
		repo: 'CmdPalBrowserBookmarks',
	},
	urls: [
		'https://github.com/GOODJINC/CmdPalBrowserBookmarks/releases/download/{github.rawTag}/GOODJINC.BrowserBookmarksforCommandPalette_{version}.0.Msixbundle',
	],
});
