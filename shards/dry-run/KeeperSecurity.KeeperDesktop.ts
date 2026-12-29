export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://docs.keeper.io/en/release-notes/desktop/web-vault-+-desktop-app',
		regex: /-release-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.keepersecurity.com/desktop_electron/packages/KeeperPasswordManager.msixbundle',
	],
});
