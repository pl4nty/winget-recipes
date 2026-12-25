export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hec.usace.army.mil/software/hec-metvue/downloads.aspx',
		regex:
			/href="downloads\/(?<file>HEC-MetVue_\d+_Portable\.zip)"[^<]*<span[^>]*><\/span> Download<\/a> HEC-MetVue (?<version>\d+(?:\.\d+)+) \(portable package\)/i,
	},
	urls: [
		{
			url: 'https://www.hec.usace.army.mil/software/hec-metvue/downloads/{captures.file}',
			overrides: {
				Architecture: 'neutral',
			},
			nestedInstallerMatches: ['bin/metvue.exe'],
		},
	],
});
