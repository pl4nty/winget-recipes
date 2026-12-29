export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hec.usace.army.mil/software/hec-ssp/download.aspx',
		regex:
			/href="downloads\/(?<file>HEC-SSP_\d+_Setup\.exe)"><span class="fas fa-download"><\/span> Download<\/a> HEC-SSP\s+(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.hec.usace.army.mil/software/hec-ssp/downloads/{captures.file}'],
});
