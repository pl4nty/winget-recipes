export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/dia-installer/best_release.json',
		regex:
			/\/dia-win32-installer\/(?<version>\d+(?:\.\d+)+)\/dia-setup-\d+(?:\.\d+)+-(?<build>\d+)-unsigned\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/dia-installer/files/dia-win32-installer/{version}/dia-setup-{version}-{captures.build}-unsigned.exe/download',
	],
});
