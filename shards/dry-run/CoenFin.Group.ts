function coenFin(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: `https://coenfin.nl/bestanden/software/${file}.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

export default {
	'CoenFin.BankStatementAnalyser': coenFin('BankStatementAnalyser64setup'),
	'CoenFin.MT940Creator': coenFin('MT940Creatorsetup64bits'),
	'CoenFin.PDFinvoice2UBL': coenFin('PDFinvoice2UBLsetup'),
	'CoenFin.SEPACreator': coenFin('SEPAcreator64setup'),
};
