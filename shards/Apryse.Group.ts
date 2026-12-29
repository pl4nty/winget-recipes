function xodoPDF(folder: string, file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://getpdfstudio.xodo.com/${folder}/${file}_win64.exe`],
		state: {
			source: 'response-header',
			url: `https://getpdfstudio.xodo.com/${folder}/${file}_win64.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'Apryse.XodoPDFReader': xodoPDF('xodopdfreader', 'XodoPDFReader'),
	'Apryse.XodoPDFStudio': xodoPDF('xodopdfstudio', 'XodoPDFStudio'),
};
