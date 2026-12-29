function uniConverter(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://download.wondershare.com/cbs_down/${file}_64bit_full14204.exe`],
		state: {
			source: 'response-header',
			url: `https://download.wondershare.com/cbs_down/${file}_64bit_full14204.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://videoconverter.wondershare.com/what-is-new.html',
		},
		replace: true,
	});
}

export default {
	'Wondershare.UniConverter.14': uniConverter('uniconverter14'),
	'Wondershare.UniConverter.15': uniConverter('uniconverter15'),
	'Wondershare.UniConverter.16': uniConverter('uniconverter16'),
	'Wondershare.UniConverter.17': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://videoconverter.wondershare.com/what-is-new.html',
			regex: /cbs_down\/uniconverter_64bit_(?<version>17\.\d+\.\d+)_full(?<product>\d+)\.exe"/i,
		},
		version: {
			source: 'product',
		},
		urls: [
			'https://download.wondershare.com/cbs_down/uniconverter_64bit_{version}_full{captures.product}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://videoconverter.wondershare.com/what-is-new.html',
		},
	}),
};
