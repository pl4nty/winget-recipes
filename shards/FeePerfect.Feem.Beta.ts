export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://feem.io/',
		regex: /"\/><path\s*d="M\d+\.\d+\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://f000.backblazeb2.com/file/feemdownloads/Feem_v{version}.0_beta_Windows_Installer.exe.zip',
	],
});
