export default defineShard({
	strategy: async () => {
		const response = await fetch(
			'http://thelightnet.com/update/updatereluxdesktop.php/?id0=25010000&idCounter=1&arch=x64',
		);
		// The update file is UTF-16.
		const feed = new TextDecoder('utf-16le').decode(await response.arrayBuffer());
		const {
			groups: [version],
		} = Anthelion.match(feed, /versionString\s*=\D*(\d+(?:\.\d+)+)/i);

		return { version };
	},
	urls: ['https://reluxnet.relux.com/download/reluxdesktop/{version}/ReluxDesktop_{version}.exe'],
});
