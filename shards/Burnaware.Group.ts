function burnAwarePr(regex: RegExp, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.burnaware.com/download.html',
			regex,
		},
		urls: [
			`https://www.burnaware.com/downloads/burnaware_${file}_{version}.exe`,
			`https://www.burnaware.com/downloads/burnaware_${file}_{version}_x64.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.burnaware.com/whats-new.html',
		},
	});
}

export default {
	'Burnaware.BurnAwareFree': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.burnaware.com/download.html',
			regex: /downloads\/burnaware_free_(\d+(?:\.\d+)+)\.exe/i,
		},
		urls: ['https://www.burnaware.com/downloads/burnaware_free_{version}.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.burnaware.com/whats-new.html',
		},
	}),
	'Burnaware.BurnAwarePremium': burnAwarePr(
		/downloads\/burnaware_premium_(?<version>\d+(?:\.\d+)+)\.exe/i,
		'premium',
	),
	'Burnaware.BurnAwarePro': burnAwarePr(/downloads\/burnaware_pro_(\d+(?:\.\d+)+)\.exe/i, 'pro'),
};
