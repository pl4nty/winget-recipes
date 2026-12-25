export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.archimatetool.com/download/',
		regex:
			/href=[\"']https:\/\/github\.com\/archimatetool\/archi\.io\/releases\/download\/(?<tag>[^/\"']+)\/Archi-Win64-Setup-(?<version>\d+(?:\.\d+)+)\.exe[\"']/i,
	},
	urls: [
		'https://github.com/archimatetool/archi.io/releases/download/{captures.tag}/Archi-Win64-Setup-{version}.exe',
		'https://github.com/archimatetool/archi.io/releases/download/{captures.tag}/Archi-Win64-{version}.zip',
	],
});
