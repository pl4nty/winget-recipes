function elsworld(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			`https://elsword-us.dn.playkog.com/Download/Downloader/ElswordInstaller_${file}(64bit).exe`,
		],
		state: {
			source: 'response-header',
			url: `https://elsword-us.dn.playkog.com/Download/Downloader/ElswordInstaller_${file}(64bit).exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'KOG.Elsworld.en': elsworld('NA'),
	'KOG.Elsworld.es': elsworld('BR'),
};
