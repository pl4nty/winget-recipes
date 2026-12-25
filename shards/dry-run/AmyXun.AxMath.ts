// The vendor home page announces the latest release ("AxMath ... V<version>") in its title block and
// links the setup archive on its download CDN, whose file name only carries the release date.
export default defineShard({
	strategy: async () => {
		const page = await fetch('https://www.amyxun.com/', { headers: { Accept: 'text/html' } }).then(
			(response) => response.text(),
		);
		const title =
			/class='corpTitle[\s\S]*?<\/h1>/i.exec(page)?.[0].replace(/<[^>]*>|&nbsp;/g, ' ') ?? '';
		const version = /\bAxMath\b[^V]*?V(\d+\.\d+)\b/i.exec(title)?.[1];
		const href =
			/href='(\/\/download\.s21i\.co99\.net\/[^']+_AxMath_Setup_Win_\d+\.zip[^']*)'/i.exec(
				page,
			)?.[1];
		if (!version || !href) throw new Error('AxMath version or download link not found');

		return { version, data: { href } };
	},
	urls: ({ data: { href } }) => [decodeURI(`https:${href}`)],
});
