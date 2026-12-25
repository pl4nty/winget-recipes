export default defineShard({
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
});
