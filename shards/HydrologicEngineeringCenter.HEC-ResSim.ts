export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hec.usace.army.mil/software/hec-ressim/downloads.aspx',
		regex:
			/href="downloads\/(?<file>HEC-ResSim_\d+_Setup\.exe)"><span class="fas fa-download"><\/span> Download<\/a> HEC-ResSim\s+(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.hec.usace.army.mil/software/hec-ressim/downloads/{captures.file}',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
