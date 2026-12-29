export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://easyeda.com/page/download').text();
		const {
			groups: [version],
		} = Anthelion.match(page, /easyeda-pro-windows-x64-(\d+(?:\.\d+)+)\.exe/);

		return { version };
	},
	urls: ['https://image.easyeda.com/files/easyeda-pro-windows-x64-{version}.exe'],
});
