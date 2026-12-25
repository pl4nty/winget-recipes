export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.maxon.net/en/downloads/cinema-4d-2024-downloads',
		regex:
			/installer\/windows\/maxon\/cinema4d\/releases\/(?<version>\d+(?:\.\d+)+)\/(?<file>Cinema4D_\d+_[\d.]+_Win\.exe)/i,
	},
	urls: [
		'https://mx-app-blob-prod.maxon.net/mx-package-production/installer/windows/maxon/cinema4d/releases/{version}/{captures.file}',
	],
});
