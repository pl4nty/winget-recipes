export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://download.kde.org/Attic/falkon/3.1/',
		regex: /Falkon\.Installer\.(\d+(?:\.\d+)+)\.0\.exe/i,
	},
	urls: [
		'https://download.kde.org/Attic/falkon/{version}/Falkon.Installer.{version}.0.exe',
		'https://download.kde.org/stable/falkon/{version}/Falkon.Installer.{version}.0.x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.falkon.org/posts/',
	},
});
