export default defineShard({
	strategy: async () => {
		const page = (path: string) =>
			fetch(`https://www.wibu.com${path}`).then((response) => response.text());
		const {
			groups: [id],
		} = Anthelion.match(
			await page('/support/user/user-software.html'),
			/CodeMeter User Runtime for Windows\s*<\/h3>[\s\S]*?Windows 64-bit">\s*<option value="(\d+)"/,
		);
		const {
			groups: [hash],
		} = Anthelion.match(
			await page(`/support/user/user-software/file/download/${id}.html`),
			/directDownload%5D=directDownload&(?:amp;)?tx_wibudownloads_downloadlist%5BuseAwsS3%5D=0&(?:amp;)?cHash=(\w+)/,
		);

		return {
			version: id!,
			data: {
				url: `https://www.wibu.com/support/user/user-software/file/download/${id}.html?tx_wibudownloads_downloadlist[directDownload]=directDownload&cHash=${hash}`,
			},
		};
	},
	version: { source: 'product' },
	urls: ({ data: { url } }) => [url],
});
