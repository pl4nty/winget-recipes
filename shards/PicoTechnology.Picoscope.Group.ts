export default {
	'PicoTechnology.Picoscope.Automotive.EA': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.picoauto.com/downloads',
			regex:
				/https:\/\/www\.picoauto\.com\/download\/software\/beta\/PicoScope_7_Automotive_Early_Access_(?<version>[\d.]+)\.x64\.exe/i,
		},
		urls: [
			'https://www.picoauto.com/download/software/beta/PicoScope_7_Automotive_Early_Access_{version}.x64.exe',
			'https://www.picoauto.com/download/software/beta/PicoScope_7_Automotive_Early_Access_{version}.arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.picoauto.com/downloads',
		},
	}),
	'PicoTechnology.Picoscope.T&M': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.picotech.com/downloads/_lightbox/picoscope-7-stable-for-windows',
			regex: /\/download\/software\/sr\/PicoScope_7_TandM_(?<version>\d+(?:\.\d+)+)\.x64\.exe/i,
		},
		urls: [
			'https://www.picotech.com/download/software/sr/PicoScope_7_TandM_{version}.x64.exe',
			'https://www.picotech.com/download/software/sr/PicoScope_7_TandM_{version}.arm64.exe',
		],
	}),
	'PicoTechnology.Picoscope.T&M.EA': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.picotech.com/downloads/_lightbox/picoscope-7-early-access-for-windows',
			regex:
				/\/download\/software\/beta\/PicoScope_7_TandM_Early_Access_(?<version>\d+(?:\.\d+)+)\.x64\.exe/i,
		},
		urls: [
			'https://www.picotech.com/download/software/beta/PicoScope_7_TandM_Early_Access_{version}.x64.exe',
			'https://www.picotech.com/download/software/beta/PicoScope_7_TandM_Early_Access_{version}.arm64.exe',
		],
	}),
};
