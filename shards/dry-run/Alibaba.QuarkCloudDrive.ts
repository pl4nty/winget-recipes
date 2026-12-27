export default defineShard({
	strategy: async () => {
		// The update feed requires a signed request: authorization is the first 8 hex digits of md5(guid + time)
		const guid = crypto.randomUUID();
		const time = Date.now().toString();
		const authorization = new Bun.CryptoHasher('md5')
			.update(`${guid}${time}`)
			.digest('hex')
			.slice(0, 8);
		// The path segment is the client's current version; 0 always receives the latest release
		const feed = await fetch('https://pan.quark.cn/update/win32/0/latest.yml', {
			headers: { 'x-guid': guid, 'x-tm': time, authorization },
		}).then((r) => r.text());
		const version = /^\s*version:\s*"?(\d+(?:\.\d+)+)"?\s*$/m.exec(feed)?.[1];
		const url = /^\s*url:\s*"?(https:\/\/[^"\s]+\.exe)"?\s*$/m.exec(feed)?.[1];
		if (!version || !url) throw new Error('Unexpected Quark update feed');

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
