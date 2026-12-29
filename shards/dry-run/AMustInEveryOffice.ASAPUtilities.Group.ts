export default {
	'AMustInEveryOffice.ASAPUtilities.Business': defineShard({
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
	}),
	'AMustInEveryOffice.ASAPUtilities.HomeStudent': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.asap-utilities.com/download.php',
			regex:
				/href="https:\/\/server1\.asap-utilities\.com\/download\/(?<dir>[^"/]+)\/ASAP_Utilities_(?<version>\d+(?:-\d+)+)_HS_Setup\.exe"/i,
		},
		version: '{version|-|.}',
		urls: [
			'https://server1.asap-utilities.com/download/{captures.dir}/ASAP_Utilities_{version}_HS_Setup.exe',
		],
	}),
};
