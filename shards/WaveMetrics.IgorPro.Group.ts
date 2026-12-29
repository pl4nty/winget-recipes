function igorPro(file: string, japaneseFile: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			`https://www.wavemetrics.net/Downloads/Win/${file}.exe`,
			`https://www.wavemetrics.net/Downloads/Win/${japaneseFile}.exe`,
		],
		state: {
			source: 'response-header',
			url: `https://www.wavemetrics.net/Downloads/Win/${file}.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://www.wavemetrics.com/news',
		},
	});
}

export default {
	'WaveMetrics.IgorPro.7': igorPro('setupIgor7', 'setupIgor7J'),
	'WaveMetrics.IgorPro.8': igorPro('setupIgor8', 'setupIgor8J'),
	'WaveMetrics.IgorPro.9': igorPro('setupIgor9', 'setupIgor9J'),
};
