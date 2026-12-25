// The "latest" endpoint serves the zip directly; its Content-Disposition names the version.
export default defineShard({
	strategy: async () => {
		const response = await Anthelion.ky.head('https://dl-cli.pstmn.io/download/latest/win64');
		const version = Anthelion.match(
			response.headers.get('content-disposition'),
			/postman-cli-(\d+(?:\.\d+)+)-windows-x64\.zip/,
			'No Postman CLI version in Content-Disposition',
		).groups[0];

		return { version };
	},
	urls: ({ version }) => [`https://dl-cli.pstmn.io/download/version/${version}/win64`],
	releaseNotes: ({ version }) => ({
		releaseNotesUrl: `https://www.postman.com/release-notes/postman-cli/#v${version.replaceAll('.', '-')}`,
	}),
});
