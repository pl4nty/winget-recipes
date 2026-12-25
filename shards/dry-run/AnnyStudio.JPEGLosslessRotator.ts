export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://annystudio.com/software/jpeglosslessrotator/',
		regex:
			/href=["']\/software\/jpeglosslessrotator\/jpegr_installer\.exe["']><b>Download free JPEG Lossless Rotator (\d+(?:\.\d+)+) installer/i,
	},
	urls: ['https://annystudio.com/software/jpeglosslessrotator/jpegr_installer.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://annystudio.com/software/jpeglosslessrotator/',
	},
});
