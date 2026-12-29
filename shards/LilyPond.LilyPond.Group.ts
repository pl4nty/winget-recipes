export default {
	'LilyPond.LilyPond': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://lilypond.org/download.html',
			regex: /\/releases\/v(\d+\.\d+\.\d+)\/downloads\/lilypond-\d+\.\d+\.\d+-mingw-x86_64\.zip/i,
		},
		urls: [
			'https://gitlab.com/lilypond/lilypond/-/releases/v{version}/downloads/lilypond-{version}-mingw-x86_64.zip',
		],
	}),
	'LilyPond.LilyPond.Unstable': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://gitlab.com/api/v4/projects/lilypond%2Flilypond/releases?per_page=20',
			regex: /"tag_name":"v(\d+\.\d*[13579]\.\d+)"/i,
		},
		urls: [
			'https://gitlab.com/api/v4/projects/lilypond%2Flilypond/packages/generic/lilypond/{version}/lilypond-{version}-mingw-x86_64.zip',
		],
	}),
};
