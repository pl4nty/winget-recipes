function viewCompanionPr(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.softwarecompanions.com/${page}.html`,
			regex: /Version (?<major>\d+)\.(?<minor>\d+)/i,
		},
		version: {
			source: 'product',
		},
		urls: [
			`https://www.softwarecompanions.no/vc{captures.major}/${file}{captures.major}{captures.minor}.exe`,
			`https://www.softwarecompanions.no/vc{captures.major}/${file}{captures.major}{captures.minor}x64.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.softwarecompanions.com/${page}.html`,
		},
	});
}

export default {
	'SoftwareCompanions.ViewCompanionPremium': viewCompanionPr('premiumupdate', 'vcpremium'),
	'SoftwareCompanions.ViewCompanionPro': viewCompanionPr('proupdate', 'vcpro'),
};
