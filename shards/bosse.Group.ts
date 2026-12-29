function bosse(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.accum.se/~bosse/',
			regex: new RegExp(String.raw`href="${name}\/${name}-(\d+)\.zip"`, 'i'),
		},
		urls: [`https://www.accum.se/~bosse/${name}/${name}-{version}.zip`],
		releaseNotes: {
			releaseNotesUrl: 'https://www.accum.se/~bosse/',
		},
	});
}

export default {
	'bosse.filedisk': bosse('filedisk'),
	'bosse.romfs': bosse('romfs'),
};
