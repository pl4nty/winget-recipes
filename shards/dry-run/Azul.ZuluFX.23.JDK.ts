export default defineShard({
	strategy: 'json',
	version: ({ version }) => {
		const {
			groups: [found],
		} = Anthelion.match(version, /zulu(\d+(?:\.\d+)+)-/i);
		return found;
	},
	json: {
		url: 'https://api.azul.com/metadata/v1/zulu/packages/?os=windows&archive_type=msi&latest=true&release_status=ga&availability_types=CA',
		path: '0.download_url',
	},
	urls: ['0.download_url'],
});
