function gdiObjects(name: string, file: string, notes: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.gdiobjects.com/downloads.php',
			regex: new RegExp(
				String.raw`${name} for Windows<\/a><\/h3>[\s\S]*?Latest Version:&nbsp;<strong>(\d+(?:\.\d+)+)<\/strong>`,
				'i',
			),
		},
		urls: [`https://www.gdiobjects.com/files/${file}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.gdiobjects.com/products/${notes}/index.php`,
		},
	});
}

export default {
	'gdiObjects.fotoXplorer': gdiObjects('fotoXplorer', 'fxpinstall', 'fotoxplorer'),
	'gdiObjects.xBar': gdiObjects('xBar', 'xbinstall', 'xbar'),
};
