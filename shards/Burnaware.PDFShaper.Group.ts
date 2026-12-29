function pdfShaper(regex: RegExp, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.pdfshaper.com/download.html',
			regex,
		},
		urls: [
			`https://www.pdfshaper.com/downloads/pdfshaper_${file}_{version}.exe`,
			`https://www.pdfshaper.com/downloads/pdfshaper_${file}_{version}_x64.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.pdfshaper.com/release-notes.html',
		},
	});
}

export default {
	'Burnaware.PDFShaper.Free': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.pdfshaper.com/download.html',
			regex: /pdfshaper_free_(\d+(?:\.\d+)+)\.exe/i,
		},
		urls: ['https://www.pdfshaper.com/downloads/pdfshaper_free_{version}.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.pdfshaper.com/release-notes.html',
		},
	}),
	'Burnaware.PDFShaper.Premium': pdfShaper(/pdfshaper_premium_(\d+(?:\.\d+)+)\.exe/i, 'premium'),
	'Burnaware.PDFShaper.Ultimate': pdfShaper(
		/downloads\/pdfshaper_ultimate_(\d+(?:\.\d+)+)\.exe/i,
		'ultimate',
	),
};
