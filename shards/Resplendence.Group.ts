function resplendence(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.resplendence.com/${page}`,
			regex: /Latest version: v ?(\d+\.\d+)/i,
		},
		urls: [
			{
				url: `https://www.resplendence.com/download/${file}.exe`,
				overrides: {
					Architecture: 'x86',
				},
			},
		],
		replace: true,
		releaseNotes: {
			releaseNotesUrl: `https://www.resplendence.com/${page}`,
		},
	});
}

function resplendenceStatic(file: string, architecture: 'x86' | 'neutral', notes: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			{
				url: `https://www.resplendence.com/download/${file}.exe`,
				overrides: {
					Architecture: architecture,
				},
			},
		],
		state: {
			source: 'response-header',
			url: `https://www.resplendence.com/download/${file}.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: `https://www.resplendence.com/${notes}`,
		},
		replace: true,
	});
}

export default {
	'Resplendence.RegistrarRegistryManager': resplendence('registrar', 'RegistrarHomeV9'),
	'Resplendence.SanityCheck': resplendenceStatic('sanitySetup', 'x86', 'sanity'),
	'Resplendence.Undeluxe': resplendenceStatic('undeluxehome', 'neutral', 'undeluxe'),
	'Resplendence.WhySoSlow': resplendence('whysoslow', 'WhySoSlowSetup'),
};
