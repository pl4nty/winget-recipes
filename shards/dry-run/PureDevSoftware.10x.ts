export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://10xeditor.com/versions.htm',
		regex: /<b>Version\s*\((\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.puredevsoftware.com/download.php?file=10x_prev_versions/10xInstaller_{version|.|_}_0.exe&type=exe',
	],
});
