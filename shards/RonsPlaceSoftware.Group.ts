function rons(name: string, product: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.ronsplace.ca/staticlink/product/${product}/download`,
			regex: new RegExp(String.raw`${name}<br\/><small>(\d+(?:\.\d+)+)<\/small>`, 'i'),
		},
		urls: [`https://www.ronsplace.ca/contentproduct/${product}/setup.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.ronsplace.ca/staticlink/product/${product}/history`,
		},
	});
}

export default {
	'RonsPlaceSoftware.RonsDataEdit': rons('Rons Data Edit', 'data-edit'),
	'RonsPlaceSoftware.RonsWebLynx': rons('Rons WebLynx', 'linkr'),
};
