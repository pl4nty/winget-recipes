export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dbpoweramp.com/codec-central-ogg-vorbis.htm',
		regex: /Ogg Vorbis Release (\d+)/i,
	},
	version: 'R{version}',
	urls: ['https://www.dbpoweramp.com/codecs-new/dBpoweramp-Codec-OggVorbis.exe'],
});
