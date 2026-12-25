export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.laurenceanthony.net/software/antconc/',
		regex:
			/href="[^"]*software\/antconc\/releases\/(?<dir>AntConc\d+)\/win\/AntConc-(?<version>\d+(?:\.\d+)+)-windows-x64-installer\.exe"/i,
	},
	urls: [
		'https://www.laurenceanthony.net/software/antconc/releases/{captures.dir}/win/AntConc-{version}-windows-x64-installer.exe',
	],
});
