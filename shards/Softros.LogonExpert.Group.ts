export default {
	'Softros.LogonExpert': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.logonexpert.com/history/',
			regex: /Version (\d+(?:\.\d+)+) \(/i,
		},
		urls: [
			'https://download.softros.com/LogonExpertSetup32.msi',
			'https://download.softros.com/LogonExpertSetup64.msi',
			'https://download.softros.com/LogonExpertSetupARM64.msi',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.logonexpert.com/history/',
		},
	}),
	'Softros.LogonExpert.Server': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: ['https://download.softros.com/LogonExpertServerSetup.exe'],
		state: {
			source: 'response-header',
			url: 'https://download.softros.com/LogonExpertServerSetup.exe',
			header: 'etag',
		},
		replace: true,
	}),
};
