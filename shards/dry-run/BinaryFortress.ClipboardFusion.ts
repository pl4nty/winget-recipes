// Binary Fortress's in-app update check returns base64-encoded UTF-16LE strings.
const decode = (value: string) =>
	new TextDecoder('utf-16le').decode(Uint8Array.from(atob(value), (c) => c.charCodeAt(0)));

export default defineShard({
	strategy: async () => {
		const { update } = await fetch('https://api.binaryfortress.com/UpdateCheck/', {
			method: 'POST',
			headers: { 'BFAPI-TargetProductID': '104', 'Content-Type': 'application/json' },
			body: JSON.stringify({ cpu: 64 }),
		}).then((response) => response.json());
		const version = decode(update.version);

		// The download link redirects to the versioned installer on binaryfortressdownloads.com.
		const response = await fetch(decode(update.urlDownloadInstaller), {
			method: 'HEAD',
			redirect: 'manual',
		});
		const location = response.headers.get('location');
		if (!location) throw new Error('No redirect for the ClipboardFusion installer');

		return { version, data: { location } };
	},
	urls: ({ data: { location } }) => [location],
});
