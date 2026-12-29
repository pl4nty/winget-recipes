function unigine(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://benchmark.unigine.com/${page}`,
			regex: /Current version: (?<version>\d+(?:\.\d+)+)/i,
		},
		urls: [`https://assets.unigine.com/d/Unigine_${file}-{version}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://benchmark.unigine.com/${page}`,
		},
	});
}

export default {
	'Unigine.HeavenBenchmark': unigine('heaven', 'Heaven'),
	'Unigine.SuperpositionBenchmark': unigine('superposition', 'Superposition'),
	'Unigine.ValleyBenchmark': unigine('valley', 'Valley'),
};
