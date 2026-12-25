export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.arcanadev.com/adtempus/versionarchive',
		regex:
			/data-file-name="\/download\/files\/adTempus (?<version>(?<major>\d+)(?:\.\d+)+) Console Only\.zip"/i,
	},
	version: '{version}.0',
	urls: [
		'https://arcanafiles.blob.core.windows.net/download/adTempus/{captures.major}/adTempus%20{version}%20Console%20Only.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.arcanadev.com/adTempus/ReleaseNotes/{version}',
	},
});
