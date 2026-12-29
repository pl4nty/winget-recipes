function winUpdateStop(folder: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.winupdatestop.com/changelog/',
			regex: /<\/i>\s*v(\d+(?:\.\d+)+)\s+&mdash;/i,
		},
		urls: [`https://downloads.winupdatestop.com/latest/winupdatestop-${folder}/setup`],
		releaseNotes: {
			releaseNotesUrl: 'https://www.winupdatestop.com/changelog/',
		},
		replace: true,
	});
}

export default {
	'NoVirusThanks.WinUpdateStop.Enterprise': winUpdateStop('enterprise'),
	'NoVirusThanks.WinUpdateStop.Standard': winUpdateStop('standard'),
};
