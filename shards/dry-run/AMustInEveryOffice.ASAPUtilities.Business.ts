export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.asap-utilities.com/download.php',
		regex:
			/href="https:\/\/server1\.asap-utilities\.com\/download\/(?<dir>[^"/]+)\/ASAP_Utilities_(?<version>\d+(?:-\d+)+)_Setup\.exe"/i,
	},
	version: '{version|-|.}',
	urls: [
		'https://server1.asap-utilities.com/download/{captures.dir}/ASAP_Utilities_{version}_Setup_NoAdmin.exe',
		'https://server1.asap-utilities.com/download/{captures.dir}/ASAP_Utilities_{version}_Setup.exe',
	],
});
