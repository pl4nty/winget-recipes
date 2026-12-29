function regressi(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: `https://regressi.fr/zip/${file}.msi`,
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
		state: {
			source: 'response-header',
			url: `https://regressi.fr/zip/${file}.msi`,
			header: 'last-modified',
		},
		replace: true,
	});
}

export default {
	'Regressi.Regressi': regressi('Regressi'),
	'Regressi.Regressi64': regressi('Regressi64'),
};
