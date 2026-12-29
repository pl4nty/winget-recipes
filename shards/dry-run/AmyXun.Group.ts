function amyXun(regex: RegExp, name: string) {
	return defineShard({
		strategy: async () => {
			const page = await fetch('https://www.amyxun.com/', {
				headers: { Accept: 'text/html' },
			}).then((response) => response.text());
			const title =
				/class='corpTitle[\s\S]*?<\/h1>/i.exec(page)?.[0].replace(/<[^>]*>|&nbsp;/g, ' ') ?? '';
			const version = regex.exec(title)?.[1];
			const href = new RegExp(
				String.raw`href='(\/\/download\.s21i\.co99\.net\/[^']+_${name}_Setup_Win_\d+\.zip[^']*)'`,
				'i',
			).exec(page)?.[1];
			if (!version || !href) throw new Error(`${name} version or download link not found`);

			return { version, data: { href } };
		},
		urls: ({ data: { href } }) => [decodeURI(`https:${href}`)],
	});
}

export default {
	// The vendor home page announces the latest release ("AxGlyph ... V<version>") in its title block and
	// links the setup archive on its download CDN, whose file name only carries the release date.
	'AmyXun.AxGlyph': amyXun(/\bAxGlyph\b[^V]*?V(\d+\.\d+)\b/i, 'AxGlyph'),
	// The vendor home page announces the latest release ("AxMath ... V<version>") in its title block and
	// links the setup archive on its download CDN, whose file name only carries the release date.
	'AmyXun.AxMath': amyXun(/\bAxMath\b[^V]*?V(\d+\.\d+)\b/i, 'AxMath'),
};
