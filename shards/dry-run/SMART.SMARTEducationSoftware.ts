export default defineShard({
	strategy: async () => {
		const [release] = await Anthelion.ky(
			'https://www.smarttech.com/_api/SoftwareDownloadTypes?FolderID=%7B68EC019A-56BC-4E16-8464-6463C51D65D0%7D',
		).json<Array<{ WindowsLink3: string }>>();
		const url = release!.WindowsLink3;

		return { version: Anthelion.match(url, /\/win\/(\d+(?:\.\d+)+)\//).groups[0], data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
