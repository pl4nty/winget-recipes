export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://s3.us-west-2.amazonaws.com/io.cribl.cdn/dl/cribl_latest_versions.json',
		path: '0.version',
	},
	urls: ['0.release.win_msi.build'],
});
