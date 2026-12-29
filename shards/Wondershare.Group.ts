function wondershare(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://download.wondershare.com/cbs_down/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://download.wondershare.com/cbs_down/${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'Wondershare.Cropro': wondershare('cropro_full6128'),
	'Wondershare.Fotophire.Toolkit': wondershare('fotophire_full3316'),
	'Wondershare.HiPDF': wondershare('hipdf-desktop_full7411'),
	'Wondershare.InClowdz': wondershare('inclowdz_full7920'),
	'Wondershare.PDFConverter.Pro': wondershare('pdf-converter-pro_full839'),
};
