export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devolutions.net/productinfo.htm',
		regex: /WorkspaceDesktopMsi\.Version=(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://cdn.devolutions.net/download/Devolutions.PasswordManager.{version}-x64.msi',
		'https://cdn.devolutions.net/download/Devolutions.PasswordManager.{version}-x64.msix',
	],
});
