export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://picard.musicbrainz.org/api/v2/releases/',
		path: 'versions.stable.tag',
	},
	urls: ['https://data.musicbrainz.org/pub/musicbrainz/picard/picard-setup-{version}.exe'],
});
