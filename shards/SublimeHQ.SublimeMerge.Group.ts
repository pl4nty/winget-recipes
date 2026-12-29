function dev(regex: RegExp, file: string, notes: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.sublimemerge.com/updates/dev_update_check',
			regex,
		},
		urls: [`https://download.sublimetext.com/sublime_merge_build_{version}_x64${file}`],
		releaseNotes: {
			releaseNotesUrl: `https://www.sublimemerge.com/${notes}`,
		},
	});
}

export default {
	'SublimeHQ.SublimeMerge.Dev': dev(/"latest_version":\s*(\d+)/i, '_setup.exe', 'dev'),
	'SublimeHQ.SublimeMerge.Dev.Portable': dev(
		/"latest_version":\s*(?<version>\d+)/i,
		'.zip',
		'download',
	),
	'SublimeHQ.SublimeMerge.Portable': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.sublimemerge.com/updates/stable_update_check',
			regex: /"latest_version":\s*(?<version>\d+)/i,
		},
		urls: ['https://download.sublimetext.com/sublime_merge_build_{version}_x64.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.sublimemerge.com/download',
		},
	}),
};
