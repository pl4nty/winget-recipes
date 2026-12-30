export default defineShard({
	strategy: async () => {
		const url = 'https://airtest.netease.com/changelog.html';
		const {
			groups: [version, date],
		} = Anthelion.match(
			await Anthelion.ky(url).text(),
			/<h1[^>]*>v(\d+(?:\.\d+)+)<\/h1>\s*<p[^>]*><span[^>]*>Release Date<\/span>:\s*(\d{4}-\d\d-\d\d)/,
		);

		return { version: `${version}.${date.replaceAll('-', '')}`, data: { version } };
	},
	urls: [
		'https://airtestproject.s3.netease.com/downloads/AirtestIDE/win64/AirtestIDE-win-{data.version}.zip',
	],
});
