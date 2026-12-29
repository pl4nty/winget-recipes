export default {
	'PaulWoolcock.SyncOutlookandGooglecalendars': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'phw198',
			repo: 'OutlookGoogleCalendarSync',
		},
		urls: [
			'https://github.com/phw198/OutlookGoogleCalendarSync/releases/download/{github.rawTag}/OGCS_Setup.exe',
		],
	}),
	'PaulWoolcock.SyncOutlookandGooglecalendars.alpha': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'phw198',
			repo: 'OutlookGoogleCalendarSync',
			method: 'api-list',
			kind: 'prerelease',
			tagRegex: /(?=-alpha$)/,
		},
		urls: [
			'https://github.com/phw198/OutlookGoogleCalendarSync/releases/download/{github.rawTag}/OGCS_Setup.exe',
		],
	}),
};
