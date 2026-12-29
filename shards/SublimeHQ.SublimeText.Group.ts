export default {
	'SublimeHQ.SublimeText.3': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.sublimetext.com/3',
			regex: /<h3>(?<version>\d+(?:\.\d+)+) \(Build (?<build>\d+)\)<\/h3>/i,
		},
		urls: [
			'https://download.sublimetext.com/Sublime%20Text%20Build%20{captures.build}%20x64%20Setup.exe',
			'https://download.sublimetext.com/Sublime%20Text%20Build%20{captures.build}%20Setup.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.sublimetext.com/3',
		},
	}),
	'SublimeHQ.SublimeText.3.Portable': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.sublimetext.com/3',
			regex: /<i>Version:<\/i> Build (\d+)/i,
		},
		urls: ['https://download.sublimetext.com/Sublime%20Text%20Build%20{version}%20x64.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.sublimetext.com/3',
		},
	}),
	'SublimeHQ.SublimeText.4': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.sublimetext.com/updates/4/stable_update_check',
			regex: /"latest_version":\s*(?<build>\d+)/i,
		},
		version: '4.0.0.{captures.build}00',
		urls: [
			'https://download.sublimetext.com/sublime_text_build_{captures.build}_x64.zip',
			'https://download.sublimetext.com/sublime_text_build_{captures.build}_x64_setup.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.sublimetext.com/download',
		},
	}),
	'SublimeHQ.SublimeText.4.Dev': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.sublimetext.com/updates/4/dev_update_check',
			regex: /"latest_version":\s*(?<version>\d+)/i,
		},
		version: '4.0.0.{version}00',
		urls: ['https://download.sublimetext.com/sublime_text_build_{version}_x64_setup.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.sublimetext.com/dev',
		},
	}),
};
