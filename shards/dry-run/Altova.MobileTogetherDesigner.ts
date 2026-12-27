export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.altova.com/thankyou?ProductCode=TD&EditionCode=Z&InstallerType=Product&Lang=en&OperatingSystem=win32',
		regex:
			/href="https:\/\/cdn\.sw\.altova\.com\/MT_(\d+(?:\.\d+)+)\/MobileTogetherDesigner_\d+(?:\.\d+)+\.exe"/i,
	},
	urls: [
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherDesigner_{version}.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherDesigner_{version}_x64.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherDesigner_{version}_DE.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherDesigner_{version}_x64_DE.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherDesigner_{version}_ES.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherDesigner_{version}_x64_ES.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherDesigner_{version}_FR.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherDesigner_{version}_x64_FR.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherDesigner_{version}_JP.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherDesigner_{version}_x64_JP.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.altova.com/support/release-notes',
	},
});
