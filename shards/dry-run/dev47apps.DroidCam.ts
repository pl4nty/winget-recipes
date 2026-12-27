// The download button opens the exe with window.open(). The site shows browser user agents a waiting page, so use a plain fetch.
export default defineShard({
	strategy: async () => {
		const page = await fetch('https://www.dev47apps.com/droidcam/windows/').then((response) =>
			response.text(),
		);
		const {
			groups: [url, version],
		} = Anthelion.match(
			page,
			/(https:\/\/files\.dev47apps\.net\/win\/DroidCam\.Setup\.(\d+(?:\.\d+)+)\.exe)/,
		);
		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
