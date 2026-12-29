// WinGet keeps the leading v (v2.5.2), which Anthelion strips from detected versions. The freeware installer is named
// after the version without dots (Install_PDFR_v252.exe) next to the Pro build on the same server.
export default defineShard({
	strategy: async () => {
		const page = await fetch('https://www.exp-systems.com/PDFreDirect/Downloads.htm').then(
			(response) => response.text(),
		);
		const {
			groups: [number],
		} = Anthelion.match(
			page,
			/<b>PDF reDirect v(\d+\.\d+\.\d+)<\/b>/i,
			'No PDF reDirect version found',
		);

		return { version: number, data: { number } };
	},
	version: ({ data: { number } }) => `v${number}`,
	urls: ({ data: { number } }) => [
		`https://www.exp-systems.com/PDFreDirect/Download/Install_PDFR_v${number.replaceAll('.', '')}.exe`,
	],
	releaseNotes: { releaseNotesUrl: 'https://www.exp-systems.com/PDFreDirect/Downloads.htm' },
});
