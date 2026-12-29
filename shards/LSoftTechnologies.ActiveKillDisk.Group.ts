function activeKillDisk(file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.killdisk.com/history.htm',
			regex: /Active@ KillDisk v\.(\d+\.\d+\.\d+)/i,
		},
		urls: [`https://download.lsoft.net/KillDisk-${file}-Setup.exe`],
		releaseNotes: {
			releaseNotesUrl: 'https://www.killdisk.com/history.htm#responsive-example-table',
		},
		replace: true,
	});
}

export default {
	'LSoftTechnologies.ActiveKillDisk.Professional': activeKillDisk('Pro'),
	'LSoftTechnologies.ActiveKillDisk.Ultimate': activeKillDisk('Ultimate'),
};
