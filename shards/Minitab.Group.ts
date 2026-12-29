export default {
	'Minitab.MinitabModules': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.minitab.com/en-us/support/downloads/',
			regex:
				/\/prodinstalls\/minitabmodules\/choosers\/(\d+(?:\.\d+)+)\/win\/massdeploy\/minitabmodules[\d.]+\.x64\.zip/i,
		},
		urls: [
			'https://files3.minitab.com/prodinstalls/minitabmodules/choosers/{version}/win/massdeploy/minitabmodules{version}.x64.zip',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://www.minitab.com/en-us/support/minitab-modules/modules-software-updates/',
		},
	}),
	'Minitab.MinitabStatisticalSoftware.22': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.minitab.com/en-us/support/downloads/',
			regex:
				/files3\.minitab\.com\/prodinstalls\/minitab\/minitab22\/(22\.\d+\.\d+\.\d+)\/win\/massdeploy\/minitab/i,
		},
		urls: [
			'https://files3.minitab.com/prodinstalls/minitab/minitab22/{version}/win/massdeploy/minitab{version}.x64.zip',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.minitab.com/en-us/support/downloads/',
		},
	}),
};
