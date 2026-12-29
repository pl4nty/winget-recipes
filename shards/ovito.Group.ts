function ovito(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.ovito.org/windows-downloads/',
			regex: new RegExp(
				String.raw`\/download\/master\/ovito-${name}-(\d+(?:\.\d+)+)-win64\.exe`,
				'i',
			),
		},
		urls: [`https://www.ovito.org/download/master/ovito-${name}-{version}-win64.exe`],
	});
}

export default {
	'ovito.ovito-basic': ovito('basic'),
	'ovito.ovito-pro': ovito('pro'),
};
