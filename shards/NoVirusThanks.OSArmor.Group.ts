function osArmor(folder: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.osarmor.com/changelog/',
			regex: /<\/i> v(\d+(?:\.\d+)+)/i,
		},
		releaseNotes: {
			releaseNotesUrl: 'https://www.osarmor.com/changelog/',
		},
		urls: [`https://downloads.osarmor.com/latest/osarmor-${folder}/setup`],
		replace: true,
	});
}

export default {
	'NoVirusThanks.OSArmor.Business': osArmor('business'),
	'NoVirusThanks.OSArmor.Enterprise': osArmor('enterprise'),
	'NoVirusThanks.OSArmor.Personal': osArmor('personal'),
};
