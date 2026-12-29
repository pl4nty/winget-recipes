function comfort(file: string, notes: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://www.comfortsoftware.com/download/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://www.comfortsoftware.com/download/${file}.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: `https://www.comfortsoftware.com/${notes}/version-history/`,
		},
		replace: true,
	});
}

export default {
	'ComfortSoftwareGroup.ComfortClipboardPro': comfort('ComfortClipboardSetup', 'clipboard-manager'),
	'ComfortSoftwareGroup.ComfortKeysPro': comfort('ComfortKeysSetup', 'comfort-keys'),
	'ComfortSoftwareGroup.ComfortOSK': comfort('ComfortOSKSetup', 'on-screen-keyboard'),
};
