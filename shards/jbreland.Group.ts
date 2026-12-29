function jbreland(page: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.legroom.net/software/${page}`,
			regex: /Current Version: (\d+(?:\.\d+)+),/i,
		},
		urls: [
			{
				url: `https://www.legroom.net/files/software/${page}{version|.|}.exe`,
				overrides: {
					Architecture: 'x86',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.legroom.net/files/software/${page}_changelog.txt`,
		},
	});
}

export default {
	'jbreland.autoflac': jbreland('autoflac'),
	'jbreland.uniextract': jbreland('uniextract'),
};
