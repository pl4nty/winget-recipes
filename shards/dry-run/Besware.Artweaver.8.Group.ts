function artweaver(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			{
				url: `https://www.artweaver.de/direct/${file}.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.artweaver.de/en/help/278',
		},
		replace: true,
	});
}

export default {
	'Besware.Artweaver.8.Free': artweaver('Artweaver'),
	'Besware.Artweaver.8.Plus': artweaver('ArtweaverPlus'),
};
