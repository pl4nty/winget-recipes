function active(file: string, notes: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://download.lsoft.net/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://download.lsoft.net/${file}.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: `https://www.lsoft.net/${notes}`,
		},
		replace: true,
	});
}

export default {
	'LSoftTechnologies.ActiveDVDEraser': active('EraseDVD-Setup', ''),
	'LSoftTechnologies.ActiveISOBurner': active('IsoBurner-Setup', ''),
	'LSoftTechnologies.ActiveZDelete': active('ZDeleteSetup', 'zdelete/'),
};
